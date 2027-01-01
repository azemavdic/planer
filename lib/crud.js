import { upit } from './db'
import { requireUser } from './session'

const greska = (res, status) => res.status(status).json({ uspjesno: false })

// tip iz adrese (npr. /api/kuca ili /api/racun/voda), samo poznate vrijednosti
const procitajTip = (req, tipovi) =>
  tipovi.find((k) => k.tip === req.query.tip)?.tip

// Vraća provjerena polja iz tijela zahtjeva, ili null ako je neka neispravna.
const procitajPolja = (body, polja) => {
  const podaci = {}
  for (const [ime, provjeri] of Object.entries(polja)) {
    if (body?.[ime] === undefined) continue
    const vrijednost = provjeri(body[ime])
    if (vrijednost === undefined) return null
    podaci[ime] = vrijednost
  }
  return podaci
}

// red iz baze u oblik koji klijent očekuje
const uZapis = ({ logicke }, { id, user_id, created_at, ...red }) => {
  for (const ime of logicke) red[ime] = Boolean(red[ime])
  return { _id: id, ...red, createdAt: created_at }
}

const nadji = async (resurs, id, userId, tip) => {
  const [red] = await upit(
    `SELECT * FROM ${resurs.tabela} WHERE id = ? AND user_id = ? AND tip = ?`,
    [id, userId, tip]
  )
  return red && uZapis(resurs, red)
}

// GET (lista) i POST za zapise prijavljenog korisnika
export const listaHandler = (resurs, tipovi) => async (req, res) => {
  const tip = procitajTip(req, tipovi)
  if (!tip) return greska(res, 404)
  const user = await requireUser(req, res)
  if (!user) return

  try {
    switch (req.method) {
      case 'GET': {
        const redovi = await upit(
          `SELECT * FROM ${resurs.tabela} WHERE user_id = ? AND tip = ? ORDER BY created_at DESC, id DESC`,
          [user.id, tip]
        )
        return res.status(200).json({
          uspjesno: true,
          user: { ime: user.ime, [tip]: redovi.map((r) => uZapis(resurs, r)) },
        })
      }
      case 'POST': {
        const uneseno = procitajPolja(req.body, resurs.polja)
        if (!uneseno) return greska(res, 400)
        const podaci = { ...resurs.podrazumijevano(), ...uneseno }
        // sva polja moraju imati vrijednost
        if (Object.keys(resurs.polja).some((p) => podaci[p] === undefined)) {
          return greska(res, 400)
        }

        const kolone = { ...podaci, user_id: user.id, tip, created_at: new Date() }
        const imena = Object.keys(kolone)
        const { insertId } = await upit(
          `INSERT INTO ${resurs.tabela} (${imena.join(', ')}) VALUES (${imena.map(() => '?').join(', ')})`,
          Object.values(kolone)
        )
        const zapis = await nadji(resurs, insertId, user.id, tip)
        return res.status(201).json({ uspjesno: true, zapis })
      }
      default:
        res.setHeader('Allow', 'GET, POST')
        return greska(res, 405)
    }
  } catch (error) {
    console.error(error)
    return greska(res, 500)
  }
}

// GET, PUT i DELETE jednog zapisa, samo ako pripada korisniku
export const stavkaHandler = (resurs, tipovi) => async (req, res) => {
  const tip = procitajTip(req, tipovi)
  if (!tip) return greska(res, 404)
  const user = await requireUser(req, res)
  if (!user) return

  const { id } = req.query
  if (!/^[1-9]\d{0,8}$/.test(id)) return greska(res, 404)

  try {
    const zapis = await nadji(resurs, Number(id), user.id, tip)
    switch (req.method) {
      case 'GET':
        if (!zapis) return greska(res, 404)
        return res.status(200).json({ uspjesno: true, zapis })
      case 'PUT': {
        if (!zapis) return greska(res, 404)
        const podaci = procitajPolja(req.body, resurs.polja)
        if (!podaci || !Object.keys(podaci).length) return greska(res, 400)
        const postavi = Object.keys(podaci).map((ime) => `${ime} = ?`)
        await upit(
          `UPDATE ${resurs.tabela} SET ${postavi.join(', ')} WHERE id = ? AND user_id = ?`,
          [...Object.values(podaci), zapis._id, user.id]
        )
        return res
          .status(200)
          .json({ uspjesno: true, zapis: { ...zapis, ...podaci } })
      }
      case 'DELETE':
        if (!zapis) return greska(res, 404)
        await upit(`DELETE FROM ${resurs.tabela} WHERE id = ? AND user_id = ?`, [
          zapis._id,
          user.id,
        ])
        return res.status(200).json({ uspjesno: true })
      default:
        res.setHeader('Allow', 'GET, PUT, DELETE')
        return greska(res, 405)
    }
  } catch (error) {
    console.error(error)
    return greska(res, 500)
  }
}
