import './index.scss'
import { icons } from '@/utils/import-icon'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAppDispatch } from '@/hooks/store'
import { logoutUser } from '@/stores/authorization/authorization.slice'

export type NavigationItem = {
  label: string
  to: string
}

type NavigationProps = {
  items: NavigationItem[]
}

export function Navigation({ items }: NavigationProps) {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  return (
    <div className="navigation">
      <div className="navigation-menu">
        {items.map((item) => (
          <NavLink
            className={({ isActive }) =>
              `navigation-menu-item${isActive ? ' active' : ''}`
            }
            key={item.to}
            to={item.to}
          >
            <p className="gilroy600">{item.label}</p>
          </NavLink>
        ))}
      </div>
      <div
        className="navigation-exit"
        onClick={() => {
          void dispatch(logoutUser()).finally(() => {
            navigate('/Authorization')
          })
        }}
      >
        <icons.iconSignOut />
        <p className="gilroy600">Sign out</p>
      </div>
    </div>
  )
}
