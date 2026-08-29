import { deleteJson } from '../client'

export function deletePost(postID: number) {
  return deleteJson<void>(`/api/posts/${postID}`)
}
