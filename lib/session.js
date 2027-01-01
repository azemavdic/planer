import { getToken } from 'next-auth/jwt'
import dbConnect from './mongodb'
import User from '../models/korisnici/User'

// Vraća prijavljenog korisnika (bez šifre) ili šalje grešku i vraća null.
export async function requireUser(req, res) {
  const token = await getToken({ req, secret: process.env.SECRET })
  if (!token?.email) {
    res.status(401).json({ uspjesno: false, poruka: 'Niste prijavljeni.' })
    return null
  }

  try {
    await dbConnect()
    const user = await User.findOne({ email: token.email }).select('_id ime')
    if (!user) {
      res.status(401).json({ uspjesno: false, poruka: 'Niste prijavljeni.' })
    }
    return user
  } catch (error) {
    console.error(error)
    res.status(503).json({ uspjesno: false, poruka: 'Baza nije dostupna.' })
    return null
  }
}
