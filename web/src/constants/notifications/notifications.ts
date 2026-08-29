import { ENotificationsType } from '@shared/enum/notifications'
import { icons } from '@/utils/import-icon'

export const NOTIFICATIONS_TYPE = {
  [ENotificationsType.Error]: {
    title: 'Error',
    Icon: icons.iconError,
  },
  [ENotificationsType.Success]: {
    title: 'Success',
    Icon: icons.iconSuccess,
  },
} as const

export const NOTIFICATION_DURATION_MS = 5000
export const NOTIFICATION_ANIMATION_MS = 350
