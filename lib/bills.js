// Month numbers are 1-12; these are the names shown to the user.
export const MONTHS = [
  'Januar', 'Februar', 'Mart', 'April', 'Maj', 'Juni',
  'Juli', 'Avgust', 'Septembar', 'Oktobar', 'Novembar', 'Decembar',
]

export const monthName = (month) => MONTHS[month - 1]

// bills arrive for the month before (in January: December of last year)
export const previousPeriod = (date = new Date()) => {
  const previous = new Date(date.getFullYear(), date.getMonth() - 1, 1)
  return { month: previous.getMonth() + 1, year: previous.getFullYear() }
}

// newest billing period first
export const sortByPeriod = (bills) =>
  [...bills].sort((a, b) => b.year * 12 + b.month - (a.year * 12 + a.month))

// hr-HR formats like Bosnian (1.234,56); bs-BA is missing in some browsers
const numberFormat = new Intl.NumberFormat('hr-HR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})
export const formatMoney = (amount) => `${numberFormat.format(amount)} KM`

// Reads a typed amount with a decimal comma or dot ("42,5", "1.234,56").
// Returns NaN if it is not a number with at most two decimals.
export const parseAmount = (input) => {
  let text = String(input).replace(/\s/g, '')
  // with a comma present, dots are thousands separators
  if (text.includes(',')) text = text.replace(/\./g, '').replace(',', '.')
  return /^\d+(\.\d{1,2})?$/.test(text) ? Number(text) : NaN
}

export const sumAmounts = (bills) =>
  bills.reduce((sum, bill) => sum + bill.amount, 0)

// amount per month for one year
export const totalsByMonth = (bills, year) =>
  MONTHS.map((_, index) =>
    sumAmounts(
      bills.filter((b) => b.month === index + 1 && b.year === year)
    )
  )
