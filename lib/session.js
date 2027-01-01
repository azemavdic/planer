import { getToken } from 'next-auth/jwt'
import { prisma } from './prisma'

// Returns the signed-in user, or sends an error response and returns null.
export async function requireUser(req, res) {
  const token = await getToken({ req, secret: process.env.SECRET })
  if (!token?.email) {
    res.status(401).json({ success: false, message: 'Niste prijavljeni.' })
    return null
  }

  try {
    const user = await prisma.user.findUnique({
      where: { email: token.email },
      select: { id: true, name: true },
    })
    if (!user) {
      res.status(401).json({ success: false, message: 'Niste prijavljeni.' })
    }
    return user ?? null
  } catch (error) {
    console.error(error)
    res.status(503).json({ success: false, message: 'Baza nije dostupna.' })
    return null
  }
}
