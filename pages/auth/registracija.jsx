import { useRouter } from 'next/router'
import { toast } from 'react-toastify'
import AuthForma from '../../components/AuthForma'

const POLJA = [
  { name: 'ime', label: 'Ime', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'E-mail', type: 'email', autoComplete: 'email' },
  { name: 'sifra', label: 'Šifra (najmanje 8 znakova)', type: 'password', autoComplete: 'new-password', minLength: 8 },
]

const Registracija = () => {
  const router = useRouter()

  const registruj = async (podaci) => {
    const res = await fetch('/api/auth/registracija', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(podaci),
    })
    const odgovor = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(odgovor.poruka || 'Registracija nije uspjela.')
    toast.success('Uspješna registracija. Prijavite se za nastavak.')
    router.push('/auth/prijava')
  }

  return (
    <AuthForma
      naslov='Registracija'
      polja={POLJA}
      dugme='Registruj se'
      veza={{ href: '/auth/prijava', tekst: 'Imate nalog? Prijavite se' }}
      posalji={registruj}
    />
  )
}

export default Registracija
