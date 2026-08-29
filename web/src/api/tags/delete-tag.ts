import { deleteJson } from '../client'

export function deleteTag(tag: string) {
  return deleteJson<void>('/api/tags', { tag })
}
