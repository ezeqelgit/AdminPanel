import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { createPost as createPostRequest } from '@/api/posts/post'
import type { CreatePostPayload } from '@/api/posts/post'
import { deletePost as deletePostRequest } from '@/api/posts/delete-post'
import { updatePost as updatePostRequest } from '@/api/posts/update-post'
import type { UpdatePostPayload } from '@/api/posts/update-post'
import { getPost, listPosts } from '@/api/posts/posts'
import type { PostDto, PostsListDto } from '@shared/dto/posts/post.dto'

type PostsState = {
  posts: PostDto[]
  page: number
  total: number
  hasMore: boolean
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  loadingMore: boolean
  createStatus: 'idle' | 'loading' | 'succeeded' | 'failed'
  updateStatus: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

const initialState: PostsState = {
  posts: [],
  page: 0,
  total: 0,
  hasMore: true,
  status: 'idle',
  loadingMore: false,
  createStatus: 'idle',
  updateStatus: 'idle',
  error: null,
}

export const fetchPosts = createAsyncThunk(
  'posts/fetchPosts',
  async (_, { rejectWithValue }) => {
    const result = await listPosts(1)

    if (!result.ok) {
      return rejectWithValue(result.error)
    }

    return result.data
  },
)

export const fetchMorePosts = createAsyncThunk(
  'posts/fetchMorePosts',
  async (_, { getState, rejectWithValue }) => {
    const state = getState() as { posts: PostsState }
    const nextPage = state.posts.page + 1
    const result = await listPosts(nextPage)

    if (!result.ok) {
      return rejectWithValue(result.error)
    }

    return result.data
  },
)

export const fetchPostById = createAsyncThunk(
  'posts/fetchPostById',
  async (postID: number, { rejectWithValue }) => {
    const result = await getPost(postID)

    if (!result.ok) {
      return rejectWithValue(result.error)
    }

    return result.data
  },
)

export const createPost = createAsyncThunk(
  'posts/createPost',
  async (payload: CreatePostPayload, { rejectWithValue }) => {
    const result = await createPostRequest(payload)

    if (!result.ok) {
      return rejectWithValue(result.error)
    }

    return result.data
  },
)

export const deletePost = createAsyncThunk(
  'posts/deletePost',
  async (postID: number, { rejectWithValue }) => {
    const result = await deletePostRequest(postID)

    if (!result.ok) {
      return rejectWithValue(result.error)
    }

    return postID
  },
)

export const updatePost = createAsyncThunk(
  'posts/updatePost',
  async (payload: UpdatePostPayload, { rejectWithValue }) => {
    const result = await updatePostRequest(payload)

    if (!result.ok) {
      return rejectWithValue(result.error)
    }

    return result.data
  },
)

function applyListPage(state: PostsState, data: PostsListDto, append: boolean) {
  state.page = data.page
  state.total = data.total
  state.hasMore = data.hasMore
  state.posts = append
    ? [
        ...state.posts,
        ...data.posts.filter(
          (post) => !state.posts.some((item) => item.postID === post.postID),
        ),
      ]
    : data.posts
}

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    setPosts(state, action: PayloadAction<PostDto[]>) {
      state.posts = action.payload
    },
    addPost(state, action: PayloadAction<PostDto>) {
      state.posts.push(action.payload)
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = 'succeeded'
        applyListPage(state, action.payload, false)
        state.error = null
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = 'failed'
        state.error =
          (action.payload as string) ??
          action.error.message ??
          'Failed to load posts'
      })
      .addCase(fetchMorePosts.pending, (state) => {
        state.loadingMore = true
        state.error = null
      })
      .addCase(fetchMorePosts.fulfilled, (state, action) => {
        state.loadingMore = false
        applyListPage(state, action.payload, true)
        state.error = null
      })
      .addCase(fetchMorePosts.rejected, (state, action) => {
        state.loadingMore = false
        state.error =
          (action.payload as string) ??
          action.error.message ??
          'Failed to load posts'
      })
      .addCase(fetchPostById.fulfilled, (state, action) => {
        const index = state.posts.findIndex(
          (post) => post.postID === action.payload.postID,
        )
        if (index === -1) {
          state.posts.unshift(action.payload)
        } else {
          state.posts[index] = action.payload
        }
      })
      .addCase(createPost.pending, (state) => {
        state.createStatus = 'loading'
        state.error = null
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.createStatus = 'succeeded'
        state.posts.unshift(action.payload)
        state.total += 1
        state.error = null
      })
      .addCase(createPost.rejected, (state, action) => {
        state.createStatus = 'failed'
        state.error =
          (action.payload as string) ??
          action.error.message ??
          'Failed to create post'
      })
      .addCase(deletePost.fulfilled, (state, action) => {
        const existed = state.posts.some(
          (post) => post.postID === action.payload,
        )
        state.posts = state.posts.filter(
          (post) => post.postID !== action.payload,
        )
        if (existed && state.total > 0) {
          state.total -= 1
        }
        state.error = null
      })
      .addCase(deletePost.rejected, (state, action) => {
        state.error =
          (action.payload as string) ??
          action.error.message ??
          'Failed to delete post'
      })
      .addCase(updatePost.pending, (state) => {
        state.updateStatus = 'loading'
        state.error = null
      })
      .addCase(updatePost.fulfilled, (state, action) => {
        state.updateStatus = 'succeeded'
        const index = state.posts.findIndex(
          (post) => post.postID === action.payload.postID,
        )
        if (index !== -1) {
          state.posts[index] = action.payload
        }
        state.error = null
      })
      .addCase(updatePost.rejected, (state, action) => {
        state.updateStatus = 'failed'
        state.error =
          (action.payload as string) ??
          action.error.message ??
          'Failed to update post'
      })
  },
})

export const { setPosts, addPost } = postsSlice.actions
export const postsReducer = postsSlice.reducer
