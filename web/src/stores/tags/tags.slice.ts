import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { deleteTag as deleteTagRequest } from '@/api/tags/delete-tag'
import { listTags } from '@/api/tags/tags'
import type { TagDto, TagsListDto } from '@shared/dto/tag/tag.dto'

type TagsState = {
  tags: TagDto[]
  page: number
  total: number
  hasMore: boolean
  search: string
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  loadingMore: boolean
  error: string | null
}

const initialState: TagsState = {
  tags: [],
  page: 0,
  total: 0,
  hasMore: true,
  search: '',
  status: 'idle',
  loadingMore: false,
  error: null,
}

export const fetchTags = createAsyncThunk(
  'tags/fetchTags',
  async (search: string | undefined, { rejectWithValue }) => {
    const term = search?.trim() ?? ''
    const result = await listTags(1, undefined, term)

    if (!result.ok) {
      return rejectWithValue(result.error)
    }

    return { data: result.data, search: term }
  },
)

export const fetchMoreTags = createAsyncThunk(
  'tags/fetchMoreTags',
  async (_, { getState, rejectWithValue }) => {
    const state = getState() as { tags: TagsState }
    const nextPage = state.tags.page + 1
    const result = await listTags(nextPage, undefined, state.tags.search)

    if (!result.ok) {
      return rejectWithValue(result.error)
    }

    return result.data
  },
)

export const deleteTag = createAsyncThunk(
  'tags/deleteTag',
  async (tag: string, { rejectWithValue }) => {
    const result = await deleteTagRequest(tag)

    if (!result.ok) {
      return rejectWithValue(result.error)
    }

    return tag
  },
)

function applyListPage(state: TagsState, data: TagsListDto, append: boolean) {
  state.page = data.page
  state.total = data.total
  state.hasMore = data.hasMore
  state.tags = append
    ? [
        ...state.tags,
        ...data.tags.filter(
          (tag) => !state.tags.some((item) => item.tag === tag.tag),
        ),
      ]
    : data.tags
}

const tagsSlice = createSlice({
  name: 'tags',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchTags.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchTags.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.search = action.payload.search
        applyListPage(state, action.payload.data, false)
        state.error = null
      })
      .addCase(fetchTags.rejected, (state, action) => {
        state.status = 'failed'
        state.error =
          (action.payload as string) ??
          action.error.message ??
          'Failed to load tags'
      })
      .addCase(fetchMoreTags.pending, (state) => {
        state.loadingMore = true
        state.error = null
      })
      .addCase(fetchMoreTags.fulfilled, (state, action) => {
        state.loadingMore = false
        applyListPage(state, action.payload, true)
        state.error = null
      })
      .addCase(fetchMoreTags.rejected, (state, action) => {
        state.loadingMore = false
        state.error =
          (action.payload as string) ??
          action.error.message ??
          'Failed to load tags'
      })
      .addCase(deleteTag.fulfilled, (state, action) => {
        const existed = state.tags.some((item) => item.tag === action.payload)
        state.tags = state.tags.filter((item) => item.tag !== action.payload)
        if (existed && state.total > 0) {
          state.total -= 1
        }
        state.error = null
      })
      .addCase(deleteTag.rejected, (state, action) => {
        state.error =
          (action.payload as string) ??
          action.error.message ??
          'Failed to delete tag'
      })
  },
})

export const tagsReducer = tagsSlice.reducer
