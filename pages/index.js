import Link from 'next/link'
import { useSession } from 'next-auth/react'
import Layout from '../components/Layout'
import { AKTIVNOSTI, RACUNI } from '../data/kategorije'
import { useListaQuery } from '../redux/api'
import { MJESECI, km, godinaRacuna } from '../lib/racuni'

const Zadaci = ({ tip, naziv, Ikona }) => {
  const { data, isError } = useListaQuery(tip)
  const otvorene = data?.filter((a) => !a.zavrsen) ?? []

  return (
    <Link href={`/${tip}`} className='block min-w-0 p-4 transition shadow-sm rounded-box bg-base-100 hover:shadow-md'>
      <h3 className='flex items-center gap-2 font-semibold'>
        <Ikona className='text-primary' aria-hidden />
        {naziv}
        {data && <span className='ml-auto badge'>{otvorene.length}</span>}
      </h3>
      {isError ? (
        <p className='mt-2 text-sm text-error'>Greška pri učitavanju</p>
      ) : !data ? (
        <p className='mt-2 text-sm'>Učitavanje…</p>
      ) : otvorene.length === 0 ? (
        <p className='mt-2 text-sm text-base-content/70'>Sve je završeno.</p>
      ) : (
        <ul className='mt-2 space-y-1 text-sm'>
          {otvorene.slice(0, 3).map((a) => (
            <li key={a._id} className='truncate'>• {a.naziv}</li>
          ))}
          {otvorene.length > 3 && <li className='text-base-content/70'>i još {otvorene.length - 3}</li>}
        </ul>
      )}
    </Link>
  )
}

const Mjesecni = ({ tip, naziv, Ikona }) => {
  const { data } = useListaQuery(`racun/${tip}`)
  const danas = new Date()
  const racuni =
    data?.filter(
      (r) => r.mjesec === MJESECI[danas.getMonth()] && godinaRacuna(r) === danas.getFullYear()
    ) ?? []
  const iznos = racuni.reduce((s, r) => s + r.iznos, 0)
  const placeno = racuni.length > 0 && racuni.every((r) => r.placeno)

  return (
    <li>
      <Link href={`/racuni/${tip}`} className='flex items-center gap-3 px-4 py-3 hover:bg-base-200'>
        <Ikona className='text-primary' aria-hidden />
        <span className='flex-1'>{naziv}</span>
        {racuni.length > 0 ? (
          <>
            <span className='tabular-nums'>{km(iznos)}</span>
            <span className={`badge ${placeno ? 'badge-success' : 'badge-warning'}`}>
              {placeno ? 'plaćeno' : 'neplaćeno'}
            </span>
          </>
        ) : (
          <span className='text-sm text-base-content/60'>{data ? 'nije uneseno' : '…'}</span>
        )}
      </Link>
    </li>
  )
}

const Pocetna = () => {
  const { data: session } = useSession()
  const naziv = session?.user?.name ?? ''
  const ime = naziv.charAt(0).toUpperCase() + naziv.slice(1)
  const danas = new Date()

  return (
    <Layout naslov='Početna'>
      <p className='mb-4 text-lg'>Dobrodošli{ime && `, ${ime}`}.</p>
      <h2 className='mb-2 font-bold'>Nezavršene aktivnosti</h2>
      <div className='grid gap-3 md:grid-cols-3'>
        {AKTIVNOSTI.map((a) => (
          <Zadaci key={a.tip} {...a} />
        ))}
      </div>
      <h2 className='mt-6 mb-2 font-bold'>
        Računi za {MJESECI[danas.getMonth()].toLowerCase()} {danas.getFullYear()}.
      </h2>
      <ul className='overflow-hidden divide-y shadow-sm divide-base-200 rounded-box bg-base-100'>
        {RACUNI.map((r) => (
          <Mjesecni key={r.tip} {...r} />
        ))}
      </ul>
    </Layout>
  )
}

Pocetna.auth = true
export default Pocetna
