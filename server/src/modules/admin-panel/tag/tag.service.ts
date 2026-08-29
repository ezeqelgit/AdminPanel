import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { LIST_PAGE_SIZE } from '@shared/constants/list'
import {
  ListTagsQueryDto,
  TagDto,
  TagsListDto,
} from '@shared/dto/tag/tag.dto'
import { hasMore, paginate } from '@shared/utils/pagination'
import { toIlikePattern } from '@shared/utils/search'
import { Repository } from 'typeorm'
import { assertAdmin } from '../../../common/helpers/assert-admin'
import { Post } from '../../../common/entity/post.entity'
import { User } from '../../../common/entity/user.entity'

type TagRow = { tag: string }
type CountRow = { count: string }

@Injectable()
export class TagService {
  constructor(
    @InjectRepository(Post)
    private readonly posts: Repository<Post>,
    @InjectRepository(User)
    private readonly users: Repository<User>,
  ) {}

  async listTags(query: ListTagsQueryDto = {}): Promise<TagsListDto> {
    const { page, limit, skip } = paginate(
      query.page,
      query.limit,
      LIST_PAGE_SIZE,
    )

    const normalizedTagSql = `NULLIF(TRIM(BOTH FROM TRIM(LEADING '#' FROM elem)), '')`
    const search = this.normalizeTag(query.search ?? '')
    const pattern = search ? toIlikePattern(search) : null
    const searchFilter = pattern
      ? `AND ${normalizedTagSql} ILIKE $1 ESCAPE '\\'`
      : ''

    const [rows, countRows] = await Promise.all([
      this.posts.query(
        `
          SELECT DISTINCT ${normalizedTagSql} AS tag
          FROM posts
          CROSS JOIN LATERAL jsonb_array_elements_text(tags) AS elem
          WHERE ${normalizedTagSql} IS NOT NULL
          ${
            pattern
              ? `AND ${normalizedTagSql} ILIKE $3 ESCAPE '\\'`
              : ''
          }
          ORDER BY tag
          LIMIT $1 OFFSET $2
        `,
        pattern ? [limit, skip, pattern] : [limit, skip],
      ) as Promise<TagRow[]>,
      this.posts.query(
        `
          SELECT COUNT(*)::int AS count
          FROM (
            SELECT DISTINCT ${normalizedTagSql} AS tag
            FROM posts
            CROSS JOIN LATERAL jsonb_array_elements_text(tags) AS elem
            WHERE ${normalizedTagSql} IS NOT NULL
            ${searchFilter}
          ) AS unique_tags
        `,
        pattern ? [pattern] : [],
      ) as Promise<CountRow[]>,
    ])
    const total = Number(countRows[0]?.count ?? 0)
    const pageTags = rows.map((row) => row.tag)

    return {
      tags: pageTags.map((tag): TagDto => ({ tag })),
      total,
      page,
      limit,
      hasMore: hasMore(skip, pageTags.length, total),
    }
  }

  async deleteTag(rawTag: string, userID: number): Promise<void> {
    await assertAdmin(this.users, userID)

    const tag = this.normalizeTag(rawTag)
    if (!tag) {
      throw new BadRequestException('Tag is required')
    }

    const updated: Array<{ id: number }> = await this.posts.query(
      `
        UPDATE posts AS p
        SET
          tags = COALESCE((
            SELECT jsonb_agg(to_jsonb(elem))
            FROM jsonb_array_elements_text(p.tags) AS elem
            WHERE NULLIF(TRIM(BOTH FROM TRIM(LEADING '#' FROM elem)), '')
              IS DISTINCT FROM $1
          ), '[]'::jsonb),
          "updatedAt" = NOW()
        WHERE EXISTS (
          SELECT 1
          FROM jsonb_array_elements_text(p.tags) AS elem
          WHERE NULLIF(TRIM(BOTH FROM TRIM(LEADING '#' FROM elem)), '') = $1
        )
        RETURNING p.id
      `,
      [tag],
    )

    if (updated.length === 0) {
      throw new NotFoundException('Tag not found')
    }
  }

  private normalizeTag(tag: string): string {
    return tag.replace(/^#+/, '').trim()
  }
}
