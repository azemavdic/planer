import { signIn } from 'next-auth/react'
import { useDispatch } from 'react-redux'
import AuthForma from '../../components/AuthForma'
import { api } from '../../redux/api'

const POLJA = [
  { name: 'email', label: 'E-mail', type: 'email', autoComplete: 'email' },
  { name: 'sifra', label: 'Šifra', type: 'password', autoComplete: 'current-password' },
]

const Prijava = () => {
  const dispatch = useDispatch()

  const prijavi = async ({ email, sifra }) => {
    const res = await signIn('credentials', { email, sifra, redirect: false })
    if (res.error) throw new Error(res.error)
    dispatch(api.util.resetApiState())
  }

  return (
    <AuthForma
      naslov='Prijava'
      polja={POLJA}
      dugme='Prijavi se'
      veza={{ href: '/auth/registracija', tekst: 'Nemate nalog? Registrujte se' }}
      posalji={prijavi}
    />
  )
}

export default Prijava
