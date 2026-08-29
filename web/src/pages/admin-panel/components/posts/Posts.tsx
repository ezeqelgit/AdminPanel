import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/button/Button'
import { ScrollList } from '@/components/scroll-list/ScrollList'
import { useAppDispatch, useAppSelector } from '@/hooks/store'
import { fetchMorePosts, fetchPosts } from '@/stores/posts/posts.slice'
import { icons } from '@/utils/import-icon'
import { Post } from '../post/Post'

export function Posts() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { posts, status, loadingMore, hasMore } = useAppSelector(
    (state) => state.posts,
  )

  useEffect(() => {
    void dispatch(fetchPosts())
  }, [dispatch])

  return (
    <>
      <Button
        className="admin-panel-action"
        label="Add Post"
        icon={icons.iconAddPost}
        onClick={() => navigate('/AdminPanel/Editor')}
      />
      <ScrollList
        loading={status === 'loading' && posts.length === 0}
        loadingMore={loadingMore}
        hasMore={hasMore}
        itemsCount={posts.length}
        onLoadMore={() => {
          void dispatch(fetchMorePosts())
        }}
      >
        {posts.map((post) => (
          <Post key={post.postID} post={post} />
        ))}
      </ScrollList>
    </>
  )
}
