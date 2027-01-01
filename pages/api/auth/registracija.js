import { hashSifra } from '../../../lib/auth'
import dbConnect from '../../../lib/mongodb'
import User from '../../../models/korisnici/User'

const odgovor = (res, status, poruka) => res.status(status).json({ poruka })

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return odgovor(res, 405, 'Neuspješno')
  }
  if (process.env.REGISTRACIJA_OTVORENA !== 'true') {
    return odgovor(res, 403, 'Registracija je trenutno zatvorena.')
  }

  const { ime, email, sifra } = req.body || {}
  if (![ime, email, sifra].every((v) => typeof v === 'string' && v.trim())) {
    return odgovor(res, 422, 'Molimo popunite sva polja')
  }
  const noviEmail = email.trim().toLowerCase()
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(noviEmail)) {
    return odgovor(res, 422, 'Email nije ispravan.')
  }
  // bcrypt koristi samo prvih 72 bajta
  if (sifra.length < 8 || Buffer.byteLength(sifra) > 72) {
    return odgovor(res, 422, 'Šifra mora imati od 8 do 72 znaka.')
  }

  try {
    await dbConnect()
    const postoji = await User.findOne({ email: noviEmail }).collation({
      locale: 'en',
      strength: 2,
    })
    if (postoji) return odgovor(res, 422, 'Korisnik već postoji.')

    const user = await User.create({
      ime: ime.trim(),
      email: noviEmail,
      sifra: await hashSifra(sifra),
    })
    return odgovor(res, 201, `Korisnik ${user.ime} uspješno kreiran`)
  } catch (error) {
    console.error(error)
    return odgovor(res, 400, 'Nešto je pošlo u krivu (api).')
  }
}
