import { ENotificationsType } from '@shared/enum/notifications';

export class NotificationsDto {
  declare type: ENotificationsType;
  declare description: string;
}