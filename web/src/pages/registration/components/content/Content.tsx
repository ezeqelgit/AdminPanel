import { Input } from '@/components/input/Input'
import { useLocation } from 'react-router-dom'
import './index.scss'

type AuthFormFields = {
  login: string
  username: string
  password: string
  confirmPassword: string
}

type ContentProps = {
  form: AuthFormFields
  setField: (field: keyof AuthFormFields, value: string) => void
}

export function Content({ form, setField }: ContentProps) {
  const { pathname } = useLocation()
  const isRegistration = pathname === '/Registration'

  return (
    <div className="content">
      <Input
        label="Login"
        placeholder="Login"
        value={form.login}
        onChange={(event) => setField('login', event.target.value)}
        autoComplete="username"
      />
      {isRegistration ? (
        <Input
          label="Username"
          placeholder="Username"
          value={form.username}
          onChange={(event) => setField('username', event.target.value)}
          autoComplete="nickname"
        />
      ) : null}
      <Input
        label="Password"
        placeholder="Password"
        type="password"
        value={form.password}
        onChange={(event) => setField('password', event.target.value)}
        autoComplete={isRegistration ? 'new-password' : 'current-password'}
      />
      {isRegistration ? (
        <Input
          label="Confirm password"
          placeholder="Password"
          type="password"
          value={form.confirmPassword}
          onChange={(event) => setField('confirmPassword', event.target.value)}
          autoComplete="new-password"
        />
      ) : null}
    </div>
  )
}
