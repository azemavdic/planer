import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { verifyPassword } from '../../../lib/auth'
import { prisma } from '../../../lib/prisma'

const LOGIN_FAILED = 'Pogrešan email ili šifra.'

export default NextAuth({
  providers: [
    CredentialsProvider({
      async authorize(credentials) {
        const { email, password } = credentials || {}
        if (typeof email !== 'string' || typeof password !== 'string') {
          throw new Error(LOGIN_FAILED)
        }

        // the database collation makes the email comparison case-insensitive
        const user = await prisma.user
          .findUnique({ where: { email: email.trim() } })
          .catch((error) => {
            console.error(error)
            throw new Error('Baza nije dostupna.')
          })

        if (!user || !(await verifyPassword(password, user.passwordHash))) {
          throw new Error(LOGIN_FAILED)
        }
        return { id: String(user.id), email: user.email, name: user.name }
      },
    }),
  ],
  session: { strategy: 'jwt' },
  secret: process.env.SECRET,
})
