import { useEffect, useRef, useState } from 'react'
import './index.scss'
import {
  NOTIFICATION_ANIMATION_MS,
  NOTIFICATION_DURATION_MS,
  NOTIFICATIONS_TYPE,
} from '@/constants/notifications/notifications'
import { useAppDispatch, useAppSelector } from '@/hooks/store'
import { clearNotification } from '@/stores/notifications/notifications.slice'

export function Notifications() {
  const dispatch = useAppDispatch()
  const notification = useAppSelector((state) => state.notifications.current)
  const [current, setCurrent] = useState(notification)
  const [isShown, setIsShown] = useState(false)
  const isShownRef = useRef(false)

  useEffect(() => {
    if (!notification) {
      isShownRef.current = false
      setIsShown(false)
      const timeout = window.setTimeout(() => setCurrent(null), NOTIFICATION_ANIMATION_MS)
      return () => window.clearTimeout(timeout)
    }

    const shouldAnimateIn = !isShownRef.current
    setCurrent(notification)

    let cancelled = false
    let frame = 0

    if (shouldAnimateIn) {
      setIsShown(false)
      frame = window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          if (!cancelled) {
            isShownRef.current = true
            setIsShown(true)
          }
        })
      })
    }

    const hide = window.setTimeout(() => {
      isShownRef.current = false
      setIsShown(false)
    }, NOTIFICATION_DURATION_MS)
    const clear = window.setTimeout(() => {
      setCurrent(null)
      dispatch(clearNotification())
    }, NOTIFICATION_DURATION_MS + NOTIFICATION_ANIMATION_MS)

    return () => {
      cancelled = true
      window.cancelAnimationFrame(frame)
      window.clearTimeout(hide)
      window.clearTimeout(clear)
    }
  }, [notification, dispatch])

  if (!current) {
    return null
  }

  const { title, Icon } = NOTIFICATIONS_TYPE[current.type]

  return (
    <div className="notifications">
      <div
        className={`notifications-item notifications-item--${current.type}${isShown ? ' notifications-item--shown' : ''}`}
      >
        <div className="notifications-item-title">
          <Icon />
          <p className="gilroy800">{title}</p>
        </div>
        <p className="gilroy400">{current.description}</p>
      </div>
    </div>
  )
}
