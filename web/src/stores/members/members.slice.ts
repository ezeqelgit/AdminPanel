import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { deleteMember as deleteMemberRequest } from '@/api/members/delete-member'
import { listMembers } from '@/api/members/members'
import type { MemberDto, MembersListDto } from '@shared/dto/member/member.dto'

type MembersState = {
  members: MemberDto[]
  page: number
  total: number
  hasMore: boolean
  search: string
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  loadingMore: boolean
  error: string | null
}

const initialState: MembersState = {
  members: [],
  page: 0,
  total: 0,
  hasMore: true,
  search: '',
  status: 'idle',
  loadingMore: false,
  error: null,
}

export const fetchMembers = createAsyncThunk(
  'members/fetchMembers',
  async (search: string | undefined, { rejectWithValue }) => {
    const term = search?.trim() ?? ''
    const result = await listMembers(1, undefined, term)

    if (!result.ok) {
      return rejectWithValue(result.error)
    }

    return { data: result.data, search: term }
  },
)

export const fetchMoreMembers = createAsyncThunk(
  'members/fetchMoreMembers',
  async (_, { getState, rejectWithValue }) => {
    const state = getState() as { members: MembersState }
    const nextPage = state.members.page + 1
    const result = await listMembers(nextPage, undefined, state.members.search)

    if (!result.ok) {
      return rejectWithValue(result.error)
    }

    return result.data
  },
)

export const deleteMember = createAsyncThunk(
  'members/deleteMember',
  async (memberID: number, { rejectWithValue }) => {
    const result = await deleteMemberRequest(memberID)

    if (!result.ok) {
      return rejectWithValue(result.error)
    }

    return memberID
  },
)

function applyListPage(
  state: MembersState,
  data: MembersListDto,
  append: boolean,
) {
  state.page = data.page
  state.total = data.total
  state.hasMore = data.hasMore
  state.members = append
    ? [
        ...state.members,
        ...data.members.filter(
          (member) =>
            !state.members.some((item) => item.memberID === member.memberID),
        ),
      ]
    : data.members
}

const membersSlice = createSlice({
  name: 'members',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchMembers.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchMembers.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.search = action.payload.search
        applyListPage(state, action.payload.data, false)
        state.error = null
      })
      .addCase(fetchMembers.rejected, (state, action) => {
        state.status = 'failed'
        state.error =
          (action.payload as string) ??
          action.error.message ??
          'Failed to load members'
      })
      .addCase(fetchMoreMembers.pending, (state) => {
        state.loadingMore = true
        state.error = null
      })
      .addCase(fetchMoreMembers.fulfilled, (state, action) => {
        state.loadingMore = false
        applyListPage(state, action.payload, true)
        state.error = null
      })
      .addCase(fetchMoreMembers.rejected, (state, action) => {
        state.loadingMore = false
        state.error =
          (action.payload as string) ??
          action.error.message ??
          'Failed to load members'
      })
      .addCase(deleteMember.fulfilled, (state, action) => {
        const existed = state.members.some(
          (member) => member.memberID === action.payload,
        )
        state.members = state.members.filter(
          (member) => member.memberID !== action.payload,
        )
        if (existed && state.total > 0) {
          state.total -= 1
        }
        state.error = null
      })
      .addCase(deleteMember.rejected, (state, action) => {
        state.error =
          (action.payload as string) ??
          action.error.message ??
          'Failed to delete member'
      })
  },
})

export const membersReducer = membersSlice.reducer
