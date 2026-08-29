import { ForbiddenException, NotFoundException } from '@nestjs/common'
import { Repository } from 'typeorm'
import { User } from '../entity/user.entity'

export async function assertAdmin(
  users: Repository<User>,
  userID: number,
): Promise<User> {
  const actor = await users.findOne({ where: { id: userID } })
  if (!actor) {
    throw new NotFoundException('User not found')
  }
  if (!actor.admin) {
    throw new ForbiddenException('Admin access required')
  }
  return actor
}
