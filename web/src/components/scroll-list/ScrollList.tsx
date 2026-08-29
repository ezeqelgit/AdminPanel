import {
  useEffect,
  useRef,
  type ReactNode,
} from 'react'
import './index.scss'

type ScrollListProps = {
  children?: ReactNode
  loading?: boolean
  loadingMore?: boolean
  hasMore?: boolean
  itemsCount?: number
  onLoadMore?: () => void
}

export function ScrollList({
  children,
  loading = false,
  loadingMore = false,
  hasMore = false,
  itemsCount = 0,
  onLoadMore,
}: ScrollListProps) {
  const loadMoreRef = useRef<HTMLDivElement>(null)
  const onLoadMoreRef = useRef(onLoadMore)
  onLoadMoreRef.current = onLoadMore

  useEffect(() => {
    const target = loadMoreRef.current
    if (!target || !hasMore || !onLoadMoreRef.current) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || loadingMore || loading) return
        onLoadMoreRef.current?.()
      },
      { root: target.closest('.scroll-list-scroller'), rootMargin: '120px' },
    )

    observer.observe(target)
    return () => observer.disconnect()
  }, [hasMore, loadingMore, loading, itemsCount])

  return (
    <div className="scroll-list">
      <div className="scroll-list-scroller">
        <div className="scroll-list-content">
          {children}
          {loading ? <p className="gilroy400">Loading...</p> : null}
          {loadingMore ? <p className="gilroy400">Loading...</p> : null}
          {hasMore ? (
            <div ref={loadMoreRef} className="scroll-list-sentinel" />
          ) : null}
        </div>
      </div>
    </div>
  )
}
