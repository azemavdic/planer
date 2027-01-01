import { prisma } from './prisma'
import { requireUser } from './session'

const fail = (res, status) => res.status(status).json({ success: false })

// type from the URL (e.g. /api/home or /api/bills/water), known values only
const readType = (req, types) =>
  types.find((t) => t.type === req.query.type)?.type

// Returns the validated fields of the request body, or null if one is invalid.
const readFields = (body, fields) => {
  const data = {}
  for (const [name, validate] of Object.entries(fields)) {
    if (body?.[name] === undefined) continue
    const value = validate(body[name])
    if (value === undefined) return null
    data[name] = value
  }
  return data
}

// database record to the shape the client expects
const toItem = ({ userId, ...record }) => ({
  ...record,
  // Prisma returns DECIMAL columns as Decimal objects
  ...(record.amount !== undefined && { amount: Number(record.amount) }),
})

// GET (list) and POST for the signed-in user's records
export const listHandler = (resource, types) => async (req, res) => {
  const type = readType(req, types)
  if (!type) return fail(res, 404)
  const user = await requireUser(req, res)
  if (!user) return

  const model = prisma[resource.model]
  try {
    switch (req.method) {
      case 'GET': {
        const records = await model.findMany({
          where: { userId: user.id, type },
          orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        })
        return res.status(200).json({ success: true, items: records.map(toItem) })
      }
      case 'POST': {
        const input = readFields(req.body, resource.fields)
        if (!input) return fail(res, 400)
        const data = { ...resource.defaults(), ...input }
        // every field needs a value
        if (Object.keys(resource.fields).some((f) => data[f] === undefined)) {
          return fail(res, 400)
        }
        const record = await model.create({
          data: { ...data, type, userId: user.id },
        })
        return res.status(201).json({ success: true, item: toItem(record) })
      }
      default:
        res.setHeader('Allow', 'GET, POST')
        return fail(res, 405)
    }
  } catch (error) {
    console.error(error)
    return fail(res, 500)
  }
}

// GET, PUT and DELETE for one record, only if it belongs to the user
export const itemHandler = (resource, types) => async (req, res) => {
  const type = readType(req, types)
  if (!type) return fail(res, 404)
  const user = await requireUser(req, res)
  if (!user) return

  const { id } = req.query
  if (!/^[1-9]\d{0,8}$/.test(id)) return fail(res, 404)

  const model = prisma[resource.model]
  const where = { id: Number(id), userId: user.id, type }
  try {
    const record = await model.findFirst({ where })
    switch (req.method) {
      case 'GET':
        if (!record) return fail(res, 404)
        return res.status(200).json({ success: true, item: toItem(record) })
      case 'PUT': {
        if (!record) return fail(res, 404)
        const data = readFields(req.body, resource.fields)
        if (!data || !Object.keys(data).length) return fail(res, 400)
        await model.updateMany({ where, data })
        const updated = await model.findFirst({ where })
        return res.status(200).json({ success: true, item: toItem(updated) })
      }
      case 'DELETE':
        if (!record) return fail(res, 404)
        await model.deleteMany({ where })
        return res.status(200).json({ success: true })
      default:
        res.setHeader('Allow', 'GET, PUT, DELETE')
        return fail(res, 405)
    }
  } catch (error) {
    console.error(error)
    return fail(res, 500)
  }
}
