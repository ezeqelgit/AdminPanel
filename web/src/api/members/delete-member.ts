import { deleteJson } from '../client'

export function deleteMember(memberID: number) {
  return deleteJson<void>(`/api/members/${memberID}`)
}
