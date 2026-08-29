import type { ComponentProps } from 'react'
import './index.scss'

type InputProps = ComponentProps<'input'> & {
  label?: string
  labelClassName?: string
}

export function Input({
  label,
  labelClassName = 'gilroy500',
  type = 'text',
  ...props
}: InputProps) {
  return (
    <div className="input-container">
      {label ? <p className={labelClassName}>{label}</p> : null}
      <input className="input gilroy400" type={type} {...props} />
    </div>
  )
}
