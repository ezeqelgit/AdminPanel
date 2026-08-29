import { useEffect } from 'react'
import { Routers } from './router'
import { Notifications } from '@/components/notifications/Notifications'
import { useAppDispatch } from '@/hooks/store'
import { restoreSession } from '@/stores/authorization/authorization.slice'

function App() {
  const dispatch = useAppDispatch()

  useEffect(() => {
    void dispatch(restoreSession())
  }, [dispatch])

  return (
    <div className="app">
      <Notifications />
      <Routers />
    </div>
  )
}

export default App
