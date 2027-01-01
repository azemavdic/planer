// Opis tabela za API: dozvoljena polja i provjera svake vrijednosti.
// Imena kolona dolaze samo odavde, nikad iz zahtjeva.
import { MJESECI } from './racuni'

const tekst = (max) => (v) =>
  typeof v === 'string' && v.trim() && v.trim().length <= max
    ? v.trim()
    : undefined
const logicka = (v) => (typeof v === 'boolean' ? v : undefined)

export const aktivnosti = {
  tabela: 'aktivnosti',
  polja: { naziv: tekst(200), opis: tekst(5000), zavrsen: logicka },
  podrazumijevano: () => ({ zavrsen: false }),
  logicke: ['zavrsen'],
}

export const troskovi = {
  tabela: 'troskovi',
  polja: {
    iznos: (v) =>
      typeof v === 'number' && v >= 0.01 && v <= 99999999.99 ? v : undefined,
    mjesec: (v) => (MJESECI.includes(v) ? v : undefined),
    godina: (v) =>
      Number.isInteger(v) && v >= 2000 && v <= 2100 ? v : undefined,
    placeno: logicka,
  },
  podrazumijevano: () => ({ godina: new Date().getFullYear(), placeno: false }),
  logicke: ['placeno'],
}
