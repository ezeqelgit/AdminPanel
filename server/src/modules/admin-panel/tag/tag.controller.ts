import { Body, Controller, Delete, Get, Query, UseGuards } from '@nestjs/common'
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { DeleteTagDto, ListTagsQueryDto } from '@shared/dto/tag/tag.dto'
import { CurrentUser } from '../../../common/auth/current-user.decorator'
import { JwtAuthGuard } from '../../../common/auth/jwt-auth.guard'
import type { RequestUser } from '../../../common/auth/auth.types'
import { TagService } from './tag.service'

@ApiTags('tags')
@UseGuards(JwtAuthGuard)
@Controller('tags')
export class TagController {
  constructor(private readonly tagService: TagService) {}

  @Get()
  @ApiOperation({ summary: 'List unique tags from posts' })
  list(@Query() query: ListTagsQueryDto) {
    return this.tagService.listTags(query)
  }

  @Delete()
  @ApiOperation({ summary: 'Remove a tag from all posts (admin only)' })
  remove(@CurrentUser() user: RequestUser, @Body() dto: DeleteTagDto) {
    return this.tagService.deleteTag(dto.tag, user.id)
  }
}
