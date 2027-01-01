import { getToken } from 'next-auth/jwt'
import { nadjiKorisnika } from './korisnici'

// Vraća prijavljenog korisnika (bez šifre) ili šalje grešku i vraća null.
export async function requireUser(req, res) {
  const token = await getToken({ req, secret: process.env.SECRET })
  if (!token?.email) {
    res.status(401).json({ uspjesno: false, poruka: 'Niste prijavljeni.' })
    return null
  }

  try {
    const user = await nadjiKorisnika(token.email)
    if (!user) {
      res.status(401).json({ uspjesno: false, poruka: 'Niste prijavljeni.' })
    }
    return user ?? null
  } catch (error) {
    console.error(error)
    res.status(503).json({ uspjesno: false, poruka: 'Baza nije dostupna.' })
    return null
  }
}
