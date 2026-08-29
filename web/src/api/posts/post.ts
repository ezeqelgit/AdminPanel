import { postFormData } from '../client'
import type { PostDto } from '@shared/dto/posts/post.dto'

export type CreatePostPayload = {
  tags: string[]
  description: string
  images: File[]
}

export function createPost(payload: CreatePostPayload) {
  const body = new FormData()
  body.append('tags', JSON.stringify(payload.tags))
  body.append('description', payload.description)
  payload.images.forEach((file) => body.append('images', file))

  return postFormData<PostDto>('/api/posts', body)
}
