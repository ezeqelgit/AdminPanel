import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common'
import { FilesInterceptor } from '@nestjs/platform-express'
import { ApiConsumes, ApiOperation, ApiTags } from '@nestjs/swagger'
import {
  CreatePostDto,
  ListPostsQueryDto,
  UpdatePostDto,
} from '@shared/dto/posts/post.dto'
import { MAX_POST_IMAGES } from '@shared/constants/posts'
import {
  imagesUploadOptions,
  type UploadedImage,
} from '../../../common/config/upload.config'
import { CurrentUser } from '../../../common/auth/current-user.decorator'
import { JwtAuthGuard } from '../../../common/auth/jwt-auth.guard'
import type { RequestUser } from '../../../common/auth/auth.types'
import { PostService } from './post.service'

const imagesInterceptor = FilesInterceptor(
  'images',
  MAX_POST_IMAGES,
  imagesUploadOptions,
)

@ApiTags('posts')
@UseGuards(JwtAuthGuard)
@Controller('posts')
export class PostController {
  constructor(private readonly postService: PostService) {}

  @Get()
  @ApiOperation({ summary: 'List posts' })
  list(@Query() query: ListPostsQueryDto) {
    return this.postService.listPosts(query)
  }

  @Get(':postID')
  @ApiOperation({ summary: 'Get a post' })
  getOne(@Param('postID', ParseIntPipe) postID: number) {
    return this.postService.getPost(postID)
  }

  @Post()
  @ApiConsumes('multipart/form-data')
  @ApiOperation({ summary: 'Create a post' })
  @UseInterceptors(imagesInterceptor)
  create(
    @CurrentUser() user: RequestUser,
    @Body() dto: CreatePostDto,
    @UploadedFiles() files: UploadedImage[] = [],
  ) {
    return this.postService.createPost(user.id, dto, files)
  }

  @Patch(':postID')
  @ApiConsumes('multipart/form-data')
  @ApiOperation({ summary: 'Update a post' })
  @UseInterceptors(imagesInterceptor)
  update(
    @CurrentUser() user: RequestUser,
    @Param('postID', ParseIntPipe) postID: number,
    @Body() dto: UpdatePostDto,
    @UploadedFiles() files: UploadedImage[] = [],
  ) {
    const existingCount = dto.existingImages?.length ?? 0
    if (existingCount + files.length > MAX_POST_IMAGES) {
      throw new BadRequestException(
        `Maximum ${MAX_POST_IMAGES} images allowed`,
      )
    }

    return this.postService.updatePost(postID, user.id, dto, files)
  }

  @Delete(':postID')
  @ApiOperation({ summary: 'Delete a post' })
  remove(
    @CurrentUser() user: RequestUser,
    @Param('postID', ParseIntPipe) postID: number,
  ) {
    return this.postService.deletePost(postID, user.id)
  }
}
