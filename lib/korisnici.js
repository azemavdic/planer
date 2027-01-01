import { upit } from './db'

// Kolacija baze ne razlikuje velika i mala slova u emailu.
export const nadjiKorisnika = async (email) => {
  const [korisnik] = await upit(
    'SELECT id, ime, email, sifra FROM korisnici WHERE email = ?',
    [email]
  )
  return korisnik
}

export const dodajKorisnika = ({ ime, email, sifra }) =>
  upit(
    'INSERT INTO korisnici (ime, email, sifra, created_at) VALUES (?, ?, ?, ?)',
    [ime, email, sifra, new Date()]
  )
