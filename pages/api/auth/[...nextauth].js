import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { provjeriSifru } from '../../../lib/auth'
import { nadjiKorisnika } from '../../../lib/korisnici'

const POGRESNA_PRIJAVA = 'Pogrešan email ili šifra.'

export default NextAuth({
  providers: [
    CredentialsProvider({
      async authorize(credentials) {
        const { email, sifra } = credentials || {}
        if (typeof email !== 'string' || typeof sifra !== 'string') {
          throw new Error(POGRESNA_PRIJAVA)
        }

        const user = await nadjiKorisnika(email.trim()).catch((error) => {
          console.error(error)
          throw new Error('Baza nije dostupna.')
        })

        if (!user || !(await provjeriSifru(sifra, user.sifra))) {
          throw new Error(POGRESNA_PRIJAVA)
        }
        return { id: String(user.id), email: user.email, name: user.ime }
      },
    }),
  ],
  session: { strategy: 'jwt' },
  secret: process.env.SECRET,
})
