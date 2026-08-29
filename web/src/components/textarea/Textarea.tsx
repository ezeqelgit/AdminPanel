import { useState, type ComponentProps } from 'react'
import './index.scss'

type TextareaProps = ComponentProps<'textarea'> & {
  maxLength?: number
  label?: string
}

export function Textarea({
  maxLength = 3750,
  label = '',
  value,
  defaultValue = '',
  onChange,
  className,
  ...props
}: TextareaProps) {
  const isControlled = value !== undefined
  const [innerValue, setInnerValue] = useState(String(defaultValue))
  const currentValue = isControlled ? String(value) : innerValue

  return (
    <div className="textarea-container">
      {label && <p className="gilroy600">{label}</p>}
      <div className="textarea">
        <textarea
          {...props}
          className={['textarea-field', 'gilroy400', className]
            .filter(Boolean)
            .join(' ')}
          placeholder={props.placeholder ?? 'Enter something...'}
          maxLength={maxLength}
          value={currentValue}
          onChange={(event) => {
            if (!isControlled) {
              setInnerValue(event.target.value)
            }
            onChange?.(event)
          }}
        />
        <p className="textarea-counter gilroy600">
          {currentValue.length} of {maxLength}
        </p>
      </div>
    </div>
  )
}
