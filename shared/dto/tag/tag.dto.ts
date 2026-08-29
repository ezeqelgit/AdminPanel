import { Type } from 'class-transformer'
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator'

export class TagDto {
  declare tag: string
}

export class TagsListDto {
  declare tags: TagDto[]
  declare total: number
  declare page: number
  declare limit: number
  declare hasMore: boolean
}

export class ListTagsQueryDto {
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

export class DeleteTagDto {
  @IsString()
  @IsNotEmpty({ message: 'Tag is required' })
  declare tag: string
}
