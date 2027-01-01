import { useRouter } from 'next/router'
import { toast } from 'react-toastify'
import AuthForm from '../../components/AuthForm'

const FIELDS = [
  { name: 'name', label: 'Ime', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'E-mail', type: 'email', autoComplete: 'email' },
  { name: 'password', label: 'Šifra (najmanje 8 znakova)', type: 'password', autoComplete: 'new-password', minLength: 8 },
]

const Register = () => {
  const router = useRouter()

  const register = async (data) => {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    const body = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(body.message || 'Registracija nije uspjela.')
    toast.success('Uspješna registracija. Prijavite se za nastavak.')
    router.push('/auth/login')
  }

  return (
    <AuthForm
      title='Registracija'
      fields={FIELDS}
      buttonLabel='Registruj se'
      link={{ href: '/auth/login', text: 'Imate nalog? Prijavite se' }}
      onSubmit={register}
    />
  )
}

export default Register
