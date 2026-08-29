import {
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Query,
  UseGuards,
} from '@nestjs/common'
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { ListMembersQueryDto } from '@shared/dto/member/member.dto'
import { CurrentUser } from '../../../common/auth/current-user.decorator'
import { JwtAuthGuard } from '../../../common/auth/jwt-auth.guard'
import type { RequestUser } from '../../../common/auth/auth.types'
import { MemberService } from './member.service'

@ApiTags('members')
@UseGuards(JwtAuthGuard)
@Controller('members')
export class MemberController {
  constructor(private readonly memberService: MemberService) {}

  @Get()
  @ApiOperation({ summary: 'List registered users' })
  list(@Query() query: ListMembersQueryDto) {
    return this.memberService.listMembers(query)
  }

  @Delete(':memberID')
  @ApiOperation({ summary: 'Delete a member (admin only)' })
  remove(
    @CurrentUser() user: RequestUser,
    @Param('memberID', ParseIntPipe) memberID: number,
  ) {
    return this.memberService.deleteMember(memberID, user.id)
  }
}
