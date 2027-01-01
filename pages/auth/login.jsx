import { signIn } from 'next-auth/react'
import { useDispatch } from 'react-redux'
import AuthForm from '../../components/AuthForm'
import { api } from '../../redux/api'

const FIELDS = [
  { name: 'email', label: 'E-mail', type: 'email', autoComplete: 'email' },
  { name: 'password', label: 'Šifra', type: 'password', autoComplete: 'current-password' },
]

const Login = () => {
  const dispatch = useDispatch()

  const login = async ({ email, password }) => {
    const res = await signIn('credentials', { email, password, redirect: false })
    if (res.error) throw new Error(res.error)
    dispatch(api.util.resetApiState())
  }

  return (
    <AuthForm
      title='Prijava'
      fields={FIELDS}
      buttonLabel='Prijavi se'
      link={{ href: '/auth/register', text: 'Nemate nalog? Registrujte se' }}
      onSubmit={login}
    />
  )
}

export default Login
