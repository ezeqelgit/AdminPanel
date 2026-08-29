import {
  Injectable,
  NotFoundException,
} from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import {
  ListMembersQueryDto,
  MemberDto,
  MembersListDto,
} from '@shared/dto/member/member.dto'
import { LIST_PAGE_SIZE } from '@shared/constants/list'
import { hasMore, paginate } from '@shared/utils/pagination'
import { toIlikePattern } from '@shared/utils/search'
import { ILike, type FindOptionsWhere, Repository } from 'typeorm'
import { assertAdmin } from '../../../common/helpers/assert-admin'
import { User } from '../../../common/entity/user.entity'

@Injectable()
export class MemberService {
  constructor(
    @InjectRepository(User)
    private readonly users: Repository<User>,
  ) {}

  async listMembers(query: ListMembersQueryDto = {}): Promise<MembersListDto> {
    const { page, limit, skip } = paginate(
      query.page,
      query.limit,
      LIST_PAGE_SIZE,
    )

    const search = query.search?.trim() ?? ''
    const where: FindOptionsWhere<User>[] | undefined = search
      ? [
          { username: ILike(toIlikePattern(search)) },
          { login: ILike(toIlikePattern(search)) },
        ]
      : undefined

    const [users, total] = await this.users.findAndCount({
      where,
      order: { id: 'DESC' },
      skip,
      take: limit,
    })

    return {
      members: users.map((user) => this.toDto(user)),
      total,
      page,
      limit,
      hasMore: hasMore(skip, users.length, total),
    }
  }

  async deleteMember(memberID: number, userID: number): Promise<void> {
    await assertAdmin(this.users, userID)

    const user = await this.users.findOne({ where: { id: memberID } })
    if (!user) {
      throw new NotFoundException('Member not found')
    }

    await this.users.remove(user)
  }

  private toDto(user: User): MemberDto {
    return {
      memberID: user.id,
      username: user.username,
    }
  }
}
