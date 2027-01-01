import { hashPassword } from '../../../lib/auth'
import { prisma } from '../../../lib/prisma'

const reply = (res, status, message) => res.status(status).json({ message })

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return reply(res, 405, 'Neuspješno')
  }
  if (process.env.REGISTRATION_OPEN !== 'true') {
    return reply(res, 403, 'Registracija je trenutno zatvorena.')
  }

  const { name, email, password } = req.body || {}
  if (![name, email, password].every((v) => typeof v === 'string' && v.trim())) {
    return reply(res, 422, 'Molimo popunite sva polja')
  }
  const newName = name.trim()
  const newEmail = email.trim().toLowerCase()
  if (newName.length > 100 || newEmail.length > 191) {
    return reply(res, 422, 'Ime ili email je predugačak.')
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(newEmail)) {
    return reply(res, 422, 'Email nije ispravan.')
  }
  // bcrypt only uses the first 72 bytes
  if (password.length < 8 || Buffer.byteLength(password) > 72) {
    return reply(res, 422, 'Šifra mora imati od 8 do 72 znaka.')
  }

  try {
    await prisma.user.create({
      data: {
        name: newName,
        email: newEmail,
        passwordHash: await hashPassword(password),
      },
    })
    return reply(res, 201, `Korisnik ${newName} uspješno kreiran`)
  } catch (error) {
    if (error.code === 'P2002') {
      return reply(res, 422, 'Korisnik već postoji.')
    }
    console.error(error)
    return reply(res, 500, 'Nešto je pošlo u krivu (api).')
  }
}
