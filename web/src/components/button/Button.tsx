import type { ComponentProps, ComponentType, SVGProps } from 'react'
import './index.scss'

type ButtonProps = ComponentProps<'button'> & {
  title?: string
  titleClassName?: string
  label?: string
  icon?: ComponentType<SVGProps<SVGSVGElement>>
}

export function Button({
  title,
  titleClassName = 'gilroy600',
  label,
  icon: Icon,
  className,
  ...props
}: ButtonProps) {
  return (
    <div className="button-container">
      {title ? <p className={titleClassName}>{title}</p> : null}
      <button className={['button', className].filter(Boolean).join(' ')} {...props}>
        {Icon && <Icon />}
        {label ? <span className="gilroy800">{label}</span> : null}
      </button>
    </div>
  )
}
