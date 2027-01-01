import Link from 'next/link'
import Layout from '../../components/Layout'
import { RACUNI } from '../../data/kategorije'
import { useListaQuery } from '../../redux/api'
import { km, poPeriodu, godinaRacuna } from '../../lib/racuni'

const Kartica = ({ tip, naziv, Ikona }) => {
  const { data, isError } = useListaQuery(`racun/${tip}`)
  const zadnji = data && poPeriodu(data)[0]

  return (
    <Link href={`/racuni/${tip}`} className='flex items-center gap-4 p-4 transition shadow-sm rounded-box bg-base-100 hover:shadow-md'>
      <span className='p-3 rounded-full bg-primary/10 text-primary'>
        <Ikona size={24} aria-hidden />
      </span>
      <span className='flex-1'>
        <span className='block font-semibold'>{naziv}</span>
        <span className='block text-sm text-base-content/70'>
          {isError
            ? 'Greška pri učitavanju'
            : !data
              ? 'Učitavanje…'
              : zadnji
                ? `${zadnji.mjesec} ${godinaRacuna(zadnji)}.`
                : 'Nema unosa'}
        </span>
      </span>
      {zadnji && <span className='font-bold'>{km(zadnji.iznos)}</span>}
    </Link>
  )
}

const Racuni = () => (
  <Layout naslov='Računi'>
    <div className='grid gap-3 sm:grid-cols-2'>
      {RACUNI.map((r) => (
        <Kartica key={r.tip} {...r} />
      ))}
    </div>
  </Layout>
)

Racuni.auth = true
export default Racuni
