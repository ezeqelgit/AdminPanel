import { getJson } from '../client'
import { LIST_PAGE_SIZE } from '@shared/constants/list'
import type { TagsListDto } from '@shared/dto/tag/tag.dto'
import { paginate } from '@shared/utils/pagination'

function tagsQuery(page?: number, limit?: number, search?: string) {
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

export function listTags(page?: number, limit?: number, search?: string) {
  return getJson<TagsListDto>(`/api/tags?${tagsQuery(page, limit, search)}`)
}
