import mongoose from 'mongoose'
import { requireUser } from './session'

// Propušta samo navedena polja i samo proste vrijednosti (bez operatora).
const odaberi = (body, polja) =>
  Object.fromEntries(
    polja
      .filter((polje) =>
        ['string', 'number', 'boolean'].includes(typeof body?.[polje])
      )
      .map((polje) => [polje, body[polje]])
  )

const greska = (res, status) => res.status(status).json({ uspjesno: false })

// tip iz adrese (npr. /api/kuca ili /api/racun/voda), samo poznate vrijednosti
const procitajTip = (req, tipovi) =>
  tipovi.find((k) => k.tip === req.query.tip)?.tip

// GET (lista) i POST za zapise prijavljenog korisnika
export const listaHandler = (Model, tipovi, polja) => async (req, res) => {
  const tip = procitajTip(req, tipovi)
  if (!tip) return greska(res, 404)
  const user = await requireUser(req, res)
  if (!user) return

  try {
    switch (req.method) {
      case 'GET': {
        const zapisi = await Model.find({ user: user._id, tip }).sort({
          createdAt: 'desc',
        })
        return res.status(200).json({
          uspjesno: true,
          user: { _id: user._id, ime: user.ime, [tip]: zapisi },
        })
      }
      case 'POST': {
        const zapis = await Model.create({
          ...odaberi(req.body, polja),
          user: user._id,
          tip,
        })
        return res.status(201).json({ uspjesno: true, zapis })
      }
      default:
        res.setHeader('Allow', 'GET, POST')
        return greska(res, 405)
    }
  } catch (error) {
    console.error(error)
    return greska(res, 400)
  }
}

// GET, PUT i DELETE jednog zapisa, samo ako pripada korisniku
export const stavkaHandler = (Model, tipovi, polja) => async (req, res) => {
  const tip = procitajTip(req, tipovi)
  if (!tip) return greska(res, 404)
  const user = await requireUser(req, res)
  if (!user) return

  const { id } = req.query
  if (!mongoose.isValidObjectId(id)) return greska(res, 404)
  const filter = { _id: id, user: user._id, tip }

  try {
    let zapis
    switch (req.method) {
      case 'GET':
        zapis = await Model.findOne(filter)
        break
      case 'PUT':
        zapis = await Model.findOneAndUpdate(
          filter,
          { $set: odaberi(req.body, polja) },
          { returnDocument: 'after', runValidators: true }
        )
        break
      case 'DELETE':
        zapis = await Model.findOneAndDelete(filter)
        break
      default:
        res.setHeader('Allow', 'GET, PUT, DELETE')
        return greska(res, 405)
    }
    if (!zapis) return greska(res, 404)
    return res.status(200).json({ uspjesno: true, zapis })
  } catch (error) {
    console.error(error)
    return greska(res, 400)
  }
}
