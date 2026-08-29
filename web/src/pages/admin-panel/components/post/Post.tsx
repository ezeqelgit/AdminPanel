import { icons } from '@/utils/import-icon'
import { formatDate } from '@/utils/format-date'
import './index.scss'
import { Button } from '@/components/button/Button'
import { useAppDispatch, useAppSelector } from '@/hooks/store'
import { deletePost } from '@/stores/posts/posts.slice'
import type { PostDto } from '@shared/dto/posts/post.dto'
import { useNavigate } from 'react-router-dom'

type PostProps = {
  post: PostDto
}

export function Post({ post }: PostProps) {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const user = useAppSelector((state) => state.authorization.user)
  const content = post.content[0]
  const tags = post.tags.map((tag) => (tag.startsWith('#') ? tag : `#${tag}`)).join(' ')
  const postImages = content?.image ?? []
  const canManage = Boolean(
    user && (user.admin || post.authorID === user.id),
  )

  async function onDelete() {
    if (!user) return

    try {
      await dispatch(deletePost(post.postID)).unwrap()
    } catch {
      return
    }
  }

  return (
    <div className="post">
      <div className="post-header">
        <div className="post-header-author">
          <div className="post-header-author-icon">
            <icons.iconUser />
          </div>
          <div className="post-header-author-name">
            <p className="gilroy600 name">{post.authorName}</p>
            <p className="gilroy600 tags">{tags}</p>
          </div>
        </div>
        <div className="post-header-functions">
          {canManage ? (
            <Button
              icon={icons.iconEdit}
              onClick={() => navigate(`/AdminPanel/Editor/${post.postID}`)}
            />
          ) : null}
          {canManage ? (
            <Button
              icon={icons.iconDelete}
              className="delete"
              onClick={() => {
                void onDelete()
              }}
            />
          ) : null}
        </div>
      </div>
      <div className="post-content">
        {postImages.length > 0 ? (
          <div className="post-content-images">
            {postImages.map((src) => (
              <img key={src} src={src} alt="" />
            ))}
          </div>
        ) : null}
        <p className="gilroy400">{content?.description ?? ''}</p>
        <p className="gilroy600 date">{formatDate(post.createdAt)}</p>
      </div>
    </div>
  )
}
