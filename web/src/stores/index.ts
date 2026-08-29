import { configureStore } from '@reduxjs/toolkit'
import { authorizationReducer } from './authorization/authorization.slice'
import { membersReducer } from './members/members.slice'
import { notificationsReducer } from './notifications/notifications.slice'
import { postsReducer } from './posts/posts.slice'
import { registrationReducer } from './registration/registration.slice'
import { tagsReducer } from './tags/tags.slice'

export const store = configureStore({
  reducer: {
    authorization: authorizationReducer,
    members: membersReducer,
    notifications: notificationsReducer,
    posts: postsReducer,
    registration: registrationReducer,
    tags: tagsReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
