import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/hooks/store'
import { loginUser } from '@/stores/authorization/authorization.slice'
import {
  registerUser,
  resetRegistrationStatus,
} from '@/stores/registration/registration.slice'

const emptyForm = {
  login: '',
  username: '',
  password: '',
  confirmPassword: '',
}

export function useAuthForm() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const isAuthorization = pathname === '/Authorization'

  const [form, setForm] = useState(emptyForm)

  const registrationStatus = useAppSelector(
    (state) => state.registration.status,
  )
  const authorizationStatus = useAppSelector(
    (state) => state.authorization.status,
  )
  const status = isAuthorization ? authorizationStatus : registrationStatus

  useEffect(() => {
    setForm(emptyForm)
    dispatch(resetRegistrationStatus())
  }, [dispatch, pathname])

  function setField(field: keyof typeof emptyForm, value: string) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  async function submit() {
    try {
      if (isAuthorization) {
        await dispatch(
          loginUser({ login: form.login, password: form.password }),
        ).unwrap()
      } else {
        await dispatch(
          registerUser({
            login: form.login,
            username: form.username,
            password: form.password,
            confirmPassword: form.confirmPassword,
          }),
        ).unwrap()
      }
      setForm(emptyForm)
      navigate('/AdminPanel/Posts')
    } catch {
      return
    }
  }

  return {
    isAuthorization,
    status,
    form,
    setField,
    submit,
  }
}
