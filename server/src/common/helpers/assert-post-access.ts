import { ForbiddenException, NotFoundException } from '@nestjs/common'
import { Repository } from 'typeorm'
import { User } from '../entity/user.entity'

type PostAccess = {
  authorID: number
}

export async function assertPostAccess(
  users: Repository<User>,
  userID: number,
  post: PostAccess,
  action: 'edit' | 'delete',
): Promise<User> {
  const user = await users.findOne({ where: { id: userID } })
  if (!user) {
    throw new NotFoundException('User not found')
  }

  if (!(user.admin || post.authorID === user.id)) {
    throw new ForbiddenException(
      action === 'edit'
        ? 'You cannot edit this post'
        : 'You cannot delete this post',
    )
  }

  return user
}
