import { Transform, Type } from 'class-transformer'
import {
  IsArray,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator'

export class PostContentDto {
  @IsString()
  @IsNotEmpty({ message: 'Description is required' })
  declare description: string

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  declare image?: string[]
}

export class PostDto {
  declare postID: number
  declare tags: string[]
  declare authorName: string
  declare authorID: number
  declare createdAt: string
  declare updatedAt?: string
  declare content: PostContentDto[]
}

export class PostsListDto {
  declare posts: PostDto[]
  declare total: number
  declare page: number
  declare limit: number
  declare hasMore: boolean
}

export class ListPostsQueryDto {
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  declare page?: number

  @Type(() => Number)
  @IsOptional()
  @IsInt()
  declare limit?: number
}

export class CreatePostDto {
  @Transform(({ value }) => {
    if (Array.isArray(value)) return value
    if (typeof value !== 'string' || !value.trim()) return []

    try {
      const parsed: unknown = JSON.parse(value)
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return value.split(/\s+/).filter(Boolean)
    }
  })
  @IsArray()
  @IsString({ each: true })
  declare tags: string[]

  @IsString()
  @IsNotEmpty({ message: 'Description is required' })
  declare description: string
}

export class UpdatePostDto {
  @Transform(({ value }) => {
    if (Array.isArray(value)) return value
    if (typeof value !== 'string' || !value.trim()) return []

    try {
      const parsed: unknown = JSON.parse(value)
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return value.split(/\s+/).filter(Boolean)
    }
  })
  @IsArray()
  @IsString({ each: true })
  declare tags: string[]

  @IsString()
  @IsNotEmpty({ message: 'Description is required' })
  declare description: string

  @Transform(({ value }) => {
    if (Array.isArray(value)) return value
    if (typeof value !== 'string' || !value.trim()) return []

    try {
      const parsed: unknown = JSON.parse(value)
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  declare existingImages?: string[]
}
