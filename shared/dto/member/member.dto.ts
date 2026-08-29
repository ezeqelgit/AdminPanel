import { Type } from 'class-transformer'
import { IsInt, IsOptional, IsString, MaxLength } from 'class-validator'

export class MemberDto {
  declare memberID: number
  declare username: string
}

export class MembersListDto {
  declare members: MemberDto[]
  declare total: number
  declare page: number
  declare limit: number
  declare hasMore: boolean
}

export class ListMembersQueryDto {
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  declare page?: number

  @Type(() => Number)
  @IsOptional()
  @IsInt()
  declare limit?: number

  @IsOptional()
  @IsString()
  @MaxLength(100)
  declare search?: string
}
