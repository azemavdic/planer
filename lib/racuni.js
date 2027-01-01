export const MJESECI = [
  'Januar', 'Februar', 'Mart', 'April', 'Maj', 'Juni',
  'Juli', 'Avgust', 'Septembar', 'Oktobar', 'Novembar', 'Decembar',
]

const period = (racun) => racun.godina * 12 + MJESECI.indexOf(racun.mjesec)

// najnoviji obračunski period prvi
export const poPeriodu = (racuni) =>
  [...racuni].sort((a, b) => period(b) - period(a))

const broj = new Intl.NumberFormat('hr-HR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})
export const km = (iznos) => `${broj.format(iznos)} KM`

export const zbir = (racuni) => racuni.reduce((s, r) => s + r.iznos, 0)

// iznos po mjesecima za jednu godinu
export const poMjesecima = (racuni, godina) =>
  MJESECI.map((mjesec) =>
    zbir(
      racuni.filter((r) => r.mjesec === mjesec && r.godina === godina)
    )
  )
