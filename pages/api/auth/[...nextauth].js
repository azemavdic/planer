import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { provjeriSifru } from '../../../lib/auth'
import dbConnect from '../../../lib/mongodb'
import User from '../../../models/korisnici/User'

const POGRESNA_PRIJAVA = 'Pogrešan email ili šifra.'

export default NextAuth({
  providers: [
    CredentialsProvider({
      async authorize(credentials) {
        const { email, sifra } = credentials || {}
        if (typeof email !== 'string' || typeof sifra !== 'string') {
          throw new Error(POGRESNA_PRIJAVA)
        }

        await dbConnect()
        // poređenje bez razlike velika/mala slova (stari nalozi)
        const user = await User.findOne({ email: email.trim() }).collation({
          locale: 'en',
          strength: 2,
        })

        if (!user || !(await provjeriSifru(sifra, user.sifra))) {
          throw new Error(POGRESNA_PRIJAVA)
        }
        return { id: String(user._id), email: user.email, name: user.ime }
      },
    }),
  ],
  session: { strategy: 'jwt' },
  secret: process.env.SECRET,
})
