import { patchFormData } from '../client'
import type { PostDto } from '@shared/dto/posts/post.dto'

export type UpdatePostPayload = {
  postID: number
  tags: string[]
  description: string
  existingImages: string[]
  images: File[]
}

export function updatePost(payload: UpdatePostPayload) {
  const body = new FormData()
  body.append('tags', JSON.stringify(payload.tags))
  body.append('description', payload.description)
  body.append('existingImages', JSON.stringify(payload.existingImages))
  payload.images.forEach((file) => body.append('images', file))

  return patchFormData<PostDto>(`/api/posts/${payload.postID}`, body)
}
