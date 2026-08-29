import './index.scss'
import { Navigation } from '@/components/navigation/Navigation'
import { Separator } from '@/components/separator/Separator'
import { ADMIN_PANEL_NAVIGATION } from '@/constants/navigation/navigation'
import { Outlet } from 'react-router-dom'

export function AdminPanel() {
  return (
    <div className="admin-panel">
      <Navigation items={ADMIN_PANEL_NAVIGATION} />
      <Separator />
      <Outlet />
    </div>
  )
}
