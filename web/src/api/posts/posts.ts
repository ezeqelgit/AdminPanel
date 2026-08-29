import { getJson } from '../client'
import { LIST_PAGE_SIZE } from '@shared/constants/list'
import type { PostDto, PostsListDto } from '@shared/dto/posts/post.dto'
import { paginate } from '@shared/utils/pagination'

export function listPosts(page?: number, limit?: number) {
  const pagination = paginate(page, limit, LIST_PAGE_SIZE)
  return getJson<PostsListDto>(
    `/api/posts?page=${pagination.page}&limit=${pagination.limit}`,
  )
}

export function getPost(postID: number) {
  return getJson<PostDto>(`/api/posts/${postID}`)
}
