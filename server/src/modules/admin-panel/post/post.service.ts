import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import {
  CreatePostDto,
  ListPostsQueryDto,
  PostDto,
  PostsListDto,
  UpdatePostDto,
} from '@shared/dto/posts/post.dto'
import { MAX_POST_IMAGES } from '@shared/constants/posts'
import { LIST_PAGE_SIZE } from '@shared/constants/list'
import { hasMore, paginate } from '@shared/utils/pagination'
import { In, Repository } from 'typeorm'
import type { UploadedImage } from '../../../common/config/upload.config'
import { Post } from '../../../common/entity/post.entity'
import { User } from '../../../common/entity/user.entity'
import { assertPostAccess } from '../../../common/helpers/assert-post-access'
import { toUploadPaths } from '../../../common/helpers/to-upload-paths'
import {
  removeImageFile,
  removePostImages,
} from '../../../common/uploads/remove-images'

@Injectable()
export class PostService {
  constructor(
    @InjectRepository(Post)
    private readonly posts: Repository<Post>,
    @InjectRepository(User)
    private readonly users: Repository<User>,
  ) {}

  async listPosts(query: ListPostsQueryDto = {}): Promise<PostsListDto> {
    const { page, limit, skip } = paginate(
      query.page,
      query.limit,
      LIST_PAGE_SIZE,
    )

    const [posts, total] = await this.posts.findAndCount({
      order: { createdAt: 'DESC' },
      skip,
      take: limit,
    })

    return {
      posts: await this.toDtoList(posts),
      total,
      page,
      limit,
      hasMore: hasMore(skip, posts.length, total),
    }
  }

  async getPost(postID: number): Promise<PostDto> {
    const post = await this.findPost(postID)
    const author = await this.users.findOne({ where: { id: post.authorID } })
    return this.toDto(post, author?.username ?? 'Unknown User')
  }

  async createPost(
    authorID: number,
    dto: CreatePostDto,
    files: UploadedImage[] = [],
  ): Promise<PostDto> {
    const author = await this.users.findOne({ where: { id: authorID } })
    if (!author) {
      throw new NotFoundException('Author not found')
    }

    const imagePaths = toUploadPaths(files)
    const saved = await this.posts.save(
      this.posts.create({
        authorID,
        tags: dto.tags,
        content: [
          {
            description: dto.description,
            ...(imagePaths.length > 0 ? { image: imagePaths } : {}),
          },
        ],
      }),
    )

    return this.toDto(saved, author.username)
  }

  async updatePost(
    postID: number,
    userID: number,
    dto: UpdatePostDto,
    files: UploadedImage[] = [],
  ): Promise<PostDto> {
    const post = await this.findPost(postID)
    await assertPostAccess(this.users, userID, post, 'edit')

    const finalImages = [...(dto.existingImages ?? []), ...toUploadPaths(files)]
    if (finalImages.length > MAX_POST_IMAGES) {
      throw new BadRequestException(
        `Maximum ${MAX_POST_IMAGES} images allowed`,
      )
    }

    const oldImages = post.content.flatMap((content) => content.image ?? [])
    for (const imagePath of oldImages) {
      if (!finalImages.includes(imagePath)) {
        removeImageFile(imagePath)
      }
    }

    post.tags = dto.tags
    post.content = [
      {
        description: dto.description,
        ...(finalImages.length > 0 ? { image: finalImages } : {}),
      },
    ]

    const saved = await this.posts.save(post)
    const author = await this.users.findOne({ where: { id: saved.authorID } })

    return this.toDto(saved, author?.username ?? 'Unknown User')
  }

  async deletePost(postID: number, userID: number): Promise<void> {
    const post = await this.findPost(postID)
    await assertPostAccess(this.users, userID, post, 'delete')

    removePostImages(post.content)
    await this.posts.remove(post)
  }

  private async findPost(postID: number): Promise<Post> {
    const post = await this.posts.findOne({ where: { id: postID } })
    if (!post) {
      throw new NotFoundException('Post not found')
    }
    return post
  }

  private async toDtoList(posts: Post[]): Promise<PostDto[]> {
    if (posts.length === 0) return []

    const authors = await this.users.findBy({
      id: In([...new Set(posts.map((post) => post.authorID))]),
    })
    const authorNameById = new Map(
      authors.map((user) => [user.id, user.username]),
    )

    return posts.map((post) =>
      this.toDto(post, authorNameById.get(post.authorID) ?? 'Unknown User'),
    )
  }

  private toDto(post: Post, authorName: string): PostDto {
    return {
      postID: post.id,
      authorID: post.authorID,
      authorName,
      tags: post.tags,
      content: post.content,
      createdAt: post.createdAt.toISOString(),
      updatedAt: post.updatedAt.toISOString(),
    }
  }
}
