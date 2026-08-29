import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { NotificationsDto } from '@shared/dto/notifications/notifications.dto'
import { ENotificationsType } from '@shared/enum/notifications'
import { loginUser } from '../authorization/authorization.slice'
import { deleteMember } from '../members/members.slice'
import { createPost, deletePost, updatePost } from '../posts/posts.slice'
import { deleteTag } from '../tags/tags.slice'
import { registerUser } from '../registration/registration.slice'

type NotificationsState = {
  current: NotificationsDto | null
}

const initialState: NotificationsState = {
  current: null,
}

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    clearNotification(state) {
      state.current = null
    },
    showNotification(state, action: PayloadAction<NotificationsDto>) {
      state.current = action.payload
    },
  },
  extraReducers(builder) {
    builder
      .addCase(registerUser.fulfilled, (state) => {
        state.current = {
          type: ENotificationsType.Success,
          description: 'Account created successfully',
        }
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.current = {
          type: ENotificationsType.Error,
          description:
            (action.payload as string) ??
            action.error.message ??
            'Registration failed',
        }
      })
      .addCase(loginUser.fulfilled, (state) => {
        state.current = {
          type: ENotificationsType.Success,
          description: 'Logged in successfully',
        }
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.current = {
          type: ENotificationsType.Error,
          description:
            (action.payload as string) ??
            action.error.message ??
            'Authorization failed',
        }
      })
      .addCase(createPost.fulfilled, (state) => {
        state.current = {
          type: ENotificationsType.Success,
          description: 'Post created successfully',
        }
      })
      .addCase(createPost.rejected, (state, action) => {
        state.current = {
          type: ENotificationsType.Error,
          description:
            (action.payload as string) ??
            action.error.message ??
            'Failed to create post',
        }
      })
      .addCase(deletePost.fulfilled, (state) => {
        state.current = {
          type: ENotificationsType.Success,
          description: 'Post deleted successfully',
        }
      })
      .addCase(deletePost.rejected, (state, action) => {
        state.current = {
          type: ENotificationsType.Error,
          description:
            (action.payload as string) ??
            action.error.message ??
            'Failed to delete post',
        }
      })
      .addCase(deleteMember.fulfilled, (state) => {
        state.current = {
          type: ENotificationsType.Success,
          description: 'Member deleted successfully',
        }
      })
      .addCase(deleteMember.rejected, (state, action) => {
        state.current = {
          type: ENotificationsType.Error,
          description:
            (action.payload as string) ??
            action.error.message ??
            'Failed to delete member',
        }
      })
      .addCase(deleteTag.fulfilled, (state) => {
        state.current = {
          type: ENotificationsType.Success,
          description: 'Tag deleted successfully',
        }
      })
      .addCase(deleteTag.rejected, (state, action) => {
        state.current = {
          type: ENotificationsType.Error,
          description:
            (action.payload as string) ??
            action.error.message ??
            'Failed to delete tag',
        }
      })
      .addCase(updatePost.fulfilled, (state) => {
        state.current = {
          type: ENotificationsType.Success,
          description: 'Post updated successfully',
        }
      })
      .addCase(updatePost.rejected, (state, action) => {
        state.current = {
          type: ENotificationsType.Error,
          description:
            (action.payload as string) ??
            action.error.message ??
            'Failed to update post',
        }
      })
  },
})

export const { clearNotification, showNotification } = notificationsSlice.actions
export const notificationsReducer = notificationsSlice.reducer
