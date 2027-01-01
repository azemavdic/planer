import { hashSifra } from '../../../lib/auth'
import { dodajKorisnika } from '../../../lib/korisnici'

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
  if (ime.trim().length > 100 || noviEmail.length > 191) {
    return odgovor(res, 422, 'Ime ili email je predugačak.')
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(noviEmail)) {
    return odgovor(res, 422, 'Email nije ispravan.')
  }
  // bcrypt koristi samo prvih 72 bajta
  if (sifra.length < 8 || Buffer.byteLength(sifra) > 72) {
    return odgovor(res, 422, 'Šifra mora imati od 8 do 72 znaka.')
  }

  try {
    await dodajKorisnika({
      ime: ime.trim(),
      email: noviEmail,
      sifra: await hashSifra(sifra),
    })
    return odgovor(res, 201, `Korisnik ${ime.trim()} uspješno kreiran`)
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return odgovor(res, 422, 'Korisnik već postoji.')
    }
    console.error(error)
    return odgovor(res, 500, 'Nešto je pošlo u krivu (api).')
  }
}
