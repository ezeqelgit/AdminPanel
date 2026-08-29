import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Button } from '@/components/button/Button'
import { Input } from '@/components/input/Input'
import { Textarea } from '@/components/textarea/Textarea'
import { useAppDispatch, useAppSelector } from '@/hooks/store'
import { showNotification } from '@/stores/notifications/notifications.slice'
import { createPost, fetchPostById, updatePost } from '@/stores/posts/posts.slice'
import { MAX_POST_IMAGES } from '@shared/constants/posts'
import { ENotificationsType } from '@shared/enum/notifications'
import { icons } from '@/utils/import-icon'
import { parseTags } from '@/utils/parse-tags'
import './index.scss'
import { formatTagsForInput } from '@/utils/format-tags'

export function Editor() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { postID } = useParams()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const user = useAppSelector((state) => state.authorization.user)
  const posts = useAppSelector((state) => state.posts.posts)
  const createStatus = useAppSelector((state) => state.posts.createStatus)
  const updateStatus = useAppSelector((state) => state.posts.updateStatus)
  const editingPost = postID
    ? posts.find((post) => post.postID === Number(postID))
    : undefined
  const isEditing = Boolean(postID)
  const [description, setDescription] = useState('')
  const [tags, setTags] = useState('')
  const [existingImages, setExistingImages] = useState<string[]>([])
  const [newImages, setNewImages] = useState<File[]>([])
  const [initialized, setInitialized] = useState(false)

  useEffect(() => {
    if (!isEditing || editingPost || initialized || !postID) return
    void dispatch(fetchPostById(Number(postID)))
      .unwrap()
      .catch(() => {
        dispatch(
          showNotification({
            type: ENotificationsType.Error,
            description: 'Post not found',
          }),
        )
        navigate('/AdminPanel/Posts')
      })
  }, [dispatch, editingPost, initialized, isEditing, navigate, postID])

  useEffect(() => {
    if (!isEditing || !editingPost || initialized) return

    const content = editingPost.content[0]
    setDescription(content?.description ?? '')
    setTags(formatTagsForInput(editingPost.tags))
    setExistingImages(content?.image ?? [])
    setNewImages([])
    setInitialized(true)
  }, [editingPost, initialized, isEditing])

  function onImagesSelected(files: FileList | null) {
    if (!files?.length) return

    const selected = Array.from(files).filter((file) =>
      file.type.startsWith('image/'),
    )

    if (existingImages.length + selected.length > MAX_POST_IMAGES) {
      dispatch(
        showNotification({
          type: ENotificationsType.Error,
          description: `You can upload a maximum of ${MAX_POST_IMAGES} images`,
        }),
      )
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
      return
    }

    setNewImages(selected)

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  async function submit() {
    if (!user) return

    try {
      if (isEditing && postID) {
        await dispatch(
          updatePost({
            postID: Number(postID),
            tags: parseTags(tags),
            description: description.trim(),
            existingImages,
            images: newImages,
          }),
        ).unwrap()
      } else {
        await dispatch(
          createPost({
            tags: parseTags(tags),
            description: description.trim(),
            images: newImages,
          }),
        ).unwrap()
      }
      navigate('/AdminPanel/Posts')
    } catch {
      return
    }
  }

  const totalImages = existingImages.length + newImages.length
  const isSaving =
    (isEditing ? updateStatus : createStatus) === 'loading'

  if (isEditing && !initialized) {
    return null
  }

  return (
    <>
      <Button
        className="admin-panel-action"
        label="Back"
        icon={icons.iconBack}
        onClick={() => navigate('/AdminPanel/Posts')}
      />
      <div className="editor">
        <Textarea
          label="Description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
        <div className="editor-section">
          <Input
            label="Tags"
            labelClassName="gilroy600"
            placeholder="Enter tags (#)"
            value={tags}
            onChange={(event) => setTags(event.target.value)}
          />
          <input
            ref={fileInputRef}
            className="editor-file"
            type="file"
            accept="image/*"
            multiple
            onChange={(event) => onImagesSelected(event.target.files)}
          />
          <Button
            title="Select images"
            label={
              totalImages > 0
                ? `Selected ${totalImages}/${MAX_POST_IMAGES}`
                : 'Select images'
            }
            onClick={() => fileInputRef.current?.click()}
          />
        </div>
        <Button
          label={isEditing ? 'Save changes' : 'Create post'}
          icon={icons.iconCreate}
          disabled={isSaving || !user}
          onClick={() => {
            void submit()
          }}
        />
      </div>
    </>
  )
}
