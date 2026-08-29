import { Button } from '@/components/button/Button'
import { useAuthForm } from '@/hooks/use-auth-form'
import { Content } from './components/content/Content'
import { Header } from './components/header/Header'
import './index.scss'

export function Registration() {
  const { isAuthorization, status, form, setField, submit } = useAuthForm()

  return (
    <div className="registration">
      <div className="registration-container">
        <Header />
        <Content form={form} setField={setField} />
        <Button
          label={isAuthorization ? 'Log in' : 'Sign up'}
          disabled={status === 'loading'}
          onClick={() => {
            void submit()
          }}
        />
      </div>
    </div>
  )
}
