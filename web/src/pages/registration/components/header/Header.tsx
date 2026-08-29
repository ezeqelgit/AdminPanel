import { HEADER_BY_ROUTE } from '@/constants/registration/header'
import { Link, useLocation } from 'react-router-dom'
import './index.scss'

export function Header() {
  const { pathname } = useLocation()
  const header =
    HEADER_BY_ROUTE[pathname as keyof typeof HEADER_BY_ROUTE] ??
    HEADER_BY_ROUTE['/Registration']

  return (
    <div className="header">
      <h1 className="gilroy800">{header.title}</h1>
      <p className="gilroy400">
        {header.hint} <Link to={header.to}>{header.action}</Link>.
      </p>
    </div>
  )
}
