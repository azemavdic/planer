// Resource descriptions for the API: Prisma model, allowed fields and a
// validator for each. Field names only ever come from here, never from the request.

const text = (max) => (v) =>
  typeof v === 'string' && v.trim() && v.trim().length <= max
    ? v.trim()
    : undefined
const bool = (v) => (typeof v === 'boolean' ? v : undefined)
const integer = (min, max) => (v) =>
  Number.isInteger(v) && v >= min && v <= max ? v : undefined

export const activities = {
  model: 'activity',
  fields: { title: text(200), description: text(5000), done: bool },
  defaults: () => ({ done: false }),
}

export const bills = {
  model: 'bill',
  fields: {
    amount: (v) =>
      typeof v === 'number' && v >= 0.01 && v <= 99999999.99 ? v : undefined,
    month: integer(1, 12),
    year: integer(2000, 2100),
    paid: bool,
  },
  defaults: () => ({ year: new Date().getFullYear(), paid: false }),
}
