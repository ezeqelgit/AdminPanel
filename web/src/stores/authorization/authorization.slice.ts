import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import {
  authorization,
  fetchCurrentUser,
  logoutRequest,
} from '@/api/authorization/authorization'
import { registerUser } from '../registration/registration.slice'
import { toAuthUser, type AuthUser } from './auth.user'

type AuthorizationState = {
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  user: AuthUser | null
  sessionChecked: boolean
}

const initialState: AuthorizationState = {
  status: 'idle',
  user: null,
  sessionChecked: false,
}

export const restoreSession = createAsyncThunk(
  'authorization/restoreSession',
  async () => {
    const result = await fetchCurrentUser()
    if (!result.ok) {
      return null
    }
    return result.data
  },
)

export const loginUser = createAsyncThunk(
  'authorization/login',
  async (
    payload: { login: string; password: string },
    { rejectWithValue },
  ) => {
    const result = await authorization(payload)

    if (!result.ok) {
      return rejectWithValue(result.error)
    }

    return result.data
  },
)

export const logoutUser = createAsyncThunk(
  'authorization/logout',
  async () => {
    await logoutRequest()
  },
)

function applySession(
  state: AuthorizationState,
  payload: { id: number; login: string; admin?: boolean },
) {
  state.status = 'succeeded'
  state.user = toAuthUser(payload)
  state.sessionChecked = true
}

const authorizationSlice = createSlice({
  name: 'authorization',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(restoreSession.fulfilled, (state, action) => {
        state.sessionChecked = true
        if (action.payload) {
          state.user = toAuthUser(action.payload)
          state.status = 'succeeded'
          return
        }
        state.user = null
        state.status = 'idle'
      })
      .addCase(restoreSession.rejected, (state) => {
        state.sessionChecked = true
        state.user = null
        state.status = 'idle'
      })
      .addCase(loginUser.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        applySession(state, action.payload)
      })
      .addCase(loginUser.rejected, (state) => {
        state.status = 'failed'
        state.user = null
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        applySession(state, action.payload)
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null
        state.status = 'idle'
        state.sessionChecked = true
      })
      .addCase(logoutUser.rejected, (state) => {
        state.user = null
        state.status = 'idle'
        state.sessionChecked = true
      })
  },
})

export const authorizationReducer = authorizationSlice.reducer
