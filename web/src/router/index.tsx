import { Navigate, Route, Routes } from 'react-router-dom'
import { Registration } from '../pages/registration/Registration'
import { AdminPanel } from '@/pages/admin-panel/AdminPanel'
import { Posts } from '@/pages/admin-panel/components/posts/Posts'
import { Editor } from '@/pages/admin-panel/components/editor/Editor'
import { List } from '@/pages/admin-panel/components/list/List'
import { GuestRoute, ProtectedRoute } from './guards'
import { useAppSelector } from '@/hooks/store'

export function Routers() {
  const user = useAppSelector((state) => state.authorization.user)

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Navigate
            to={user ? '/AdminPanel/Posts' : '/Authorization'}
            replace
          />
        }
      />
      <Route
        path="/Registration"
        element={
          <GuestRoute>
            <Registration />
          </GuestRoute>
        }
      />
      <Route
        path="/Authorization"
        element={
          <GuestRoute>
            <Registration />
          </GuestRoute>
        }
      />
      <Route
        path="/AdminPanel"
        element={
          <ProtectedRoute>
            <AdminPanel />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="Posts" replace />} />
        <Route path="Posts" element={<Posts />} />
        <Route path="Members" element={<List key="members" />} />
        <Route path="Tags" element={<List key="tags" />} />
        <Route path="Editor" element={<Editor />} />
        <Route path="Editor/:postID" element={<Editor />} />
      </Route>
      <Route
        path="*"
        element={
          <Navigate
            to={user ? '/AdminPanel/Posts' : '/Authorization'}
            replace
          />
        }
      />
    </Routes>
  )
}
