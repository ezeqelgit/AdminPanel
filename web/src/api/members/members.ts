import { getJson } from '../client'
import { LIST_PAGE_SIZE } from '@shared/constants/list'
import type { MembersListDto } from '@shared/dto/member/member.dto'
import { paginate } from '@shared/utils/pagination'

function membersQuery(page?: number, limit?: number, search?: string) {
  const pagination = paginate(page, limit, LIST_PAGE_SIZE)
  const params = new URLSearchParams({
    page: String(pagination.page),
    limit: String(pagination.limit),
  })
  const term = search?.trim()
  if (term) {
    params.set('search', term)
  }
  return params.toString()
}

export function listMembers(page?: number, limit?: number, search?: string) {
  return getJson<MembersListDto>(`/api/members?${membersQuery(page, limit, search)}`)
}
