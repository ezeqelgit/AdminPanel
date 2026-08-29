import type { NavigationItem } from '@/components/navigation/Navigation'
import { ENavigation } from '@shared/enum/navigation'

export const ADMIN_PANEL_NAVIGATION: NavigationItem[] = [
  { label: ENavigation.Posts, to: '/AdminPanel/Posts' },
  { label: ENavigation.Members, to: '/AdminPanel/Members' },
  { label: ENavigation.Tags, to: '/AdminPanel/Tags' },
]
