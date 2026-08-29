import type { ComponentType, SVGProps } from 'react'
import { icons } from '@/utils/import-icon'
import { Button } from '@/components/button/Button'
import './index.scss'

export type ListItemData = {
  id: string
  title?: string
  subtitle?: string
}

type ListItemProps = {
  item: ListItemData
  icon?: ComponentType<SVGProps<SVGSVGElement>>
  showIcon?: boolean
  onDelete?: (id: string) => void
}

export function ListItem({
  item,
  icon: Icon = icons.iconUser,
  showIcon = true,
  onDelete,
}: ListItemProps) {
  return (
    <div className="list-item">
      <div className="list-item-info">
        {showIcon ? (
          <div className="list-item-info-icon">
            <Icon />
          </div>
        ) : null}
        <div className="list-item-info-text">
          {item.title ? (
            <p className="gilroy600 title">{item.title}</p>
          ) : null}
          {item.subtitle ? (
            <p className="gilroy600 subtitle">{item.subtitle}</p>
          ) : null}
        </div>
      </div>
      <div className="list-item-actions">
        {onDelete ? (
          <Button
            icon={icons.iconDelete}
            className="delete"
            onClick={() => onDelete(item.id)}
          />
        ) : null}
      </div>
    </div>
  )
}
