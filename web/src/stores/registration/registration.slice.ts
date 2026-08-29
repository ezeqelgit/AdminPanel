import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { registration } from '@/api/registration/registration'

type RegistrationState = {
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

const initialState: RegistrationState = {
  status: 'idle',
  error: null,
}

export const registerUser = createAsyncThunk(
  'registration/register',
  async (
    payload: {
      login: string
      username: string
      password: string
      confirmPassword: string
    },
    { rejectWithValue },
  ) => {
    const result = await registration(payload)

    if (!result.ok) {
      return rejectWithValue(result.error)
    }

    return result.data
  },
)

const registrationSlice = createSlice({
  name: 'registration',
  initialState,
  reducers: {
    resetRegistrationStatus() {
      return initialState
    },
  },
  extraReducers(builder) {
    builder
      .addCase(registerUser.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(registerUser.fulfilled, () => initialState)
      .addCase(registerUser.rejected, (state, action) => {
        state.status = 'failed'
        state.error =
          (action.payload as string) ??
          action.error.message ??
          'Registration failed'
      })
  },
})

export const { resetRegistrationStatus } = registrationSlice.actions
export const registrationReducer = registrationSlice.reducer
