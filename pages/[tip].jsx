import { useState } from 'react'
import { toast } from 'react-toastify'
import { MdAdd, MdEdit, MdDelete } from 'react-icons/md'
import Layout from '../components/Layout'
import AktivnostForma from '../components/AktivnostForma'
import Potvrda from '../components/Potvrda'
import { Ucitavanje, Greska, Prazno } from '../components/Stanje'
import { AKTIVNOSTI } from '../data/kategorije'
import { useListaQuery, useIzmijeniMutation, useObrisiMutation } from '../redux/api'

const FILTERI = [
  { id: 'sve', naziv: 'Sve', test: () => true },
  { id: 'otvorene', naziv: 'Nezavršene', test: (a) => !a.zavrsen },
  { id: 'zavrsene', naziv: 'Završene', test: (a) => a.zavrsen },
]

const datum = new Intl.DateTimeFormat('hr-HR', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
})

const Lista = ({ tip, naziv }) => {
  const { data = [], isLoading, isError, refetch } = useListaQuery(tip)
  const [izmijeni] = useIzmijeniMutation()
  const [obrisi] = useObrisiMutation()
  const [filter, setFilter] = useState('sve')
  const [tekst, setTekst] = useState('')
  const [forma, setForma] = useState(null) // { zapis } ili null
  const [brisanje, setBrisanje] = useState(null)

  const trazeno = tekst.trim().toLowerCase()
  const pogoci = data.filter((a) =>
    `${a.naziv} ${a.opis}`.toLowerCase().includes(trazeno)
  )
  const vidljive = pogoci.filter(FILTERI.find((f) => f.id === filter).test)

  const oznaci = async (a) => {
    try {
      await izmijeni({ put: tip, id: a._id, podaci: { zavrsen: !a.zavrsen } }).unwrap()
    } catch {
      toast.error('Izmjena nije uspjela.')
    }
  }

  return (
    <Layout naslov={naziv}>
      <div className='flex flex-col gap-3 mb-4 sm:flex-row sm:items-center sm:justify-between'>
        <div role='group' aria-label='Filter' className='join'>
          {FILTERI.map((f) => (
            <button
              key={f.id}
              type='button'
              aria-pressed={filter === f.id}
              className={`join-item btn btn-sm ${filter === f.id ? 'btn-primary' : ''}`}
              onClick={() => setFilter(f.id)}
            >
              {f.naziv} ({pogoci.filter(f.test).length})
            </button>
          ))}
        </div>
        <input
          type='search'
          className='w-full input input-bordered input-sm sm:w-64'
          placeholder='Pretraga'
          aria-label='Pretraga'
          value={tekst}
          onChange={(e) => setTekst(e.target.value)}
        />
      </div>

      {isLoading ? (
        <Ucitavanje />
      ) : isError ? (
        <Greska ponovo={refetch} />
      ) : vidljive.length === 0 ? (
        <Prazno>
          {data.length === 0 ? 'Još nema aktivnosti. Dodajte prvu dugmetom +.' : 'Nema rezultata.'}
        </Prazno>
      ) : (
        <ul className='space-y-3'>
          {vidljive.map((a) => (
            <li key={a._id} className='flex items-start gap-3 p-4 shadow-sm rounded-box bg-base-100'>
              <input
                type='checkbox'
                className='mt-1 checkbox checkbox-primary'
                checked={Boolean(a.zavrsen)}
                onChange={() => oznaci(a)}
                aria-label={`Završeno: ${a.naziv}`}
              />
              <div className='flex-1 min-w-0 break-words'>
                <h2 className={`font-semibold ${a.zavrsen ? 'line-through text-base-content/60' : ''}`}>{a.naziv}</h2>
                <p className='whitespace-pre-line'>{a.opis}</p>
                <time className='text-xs text-base-content/60' dateTime={a.createdAt}>
                  {datum.format(new Date(a.createdAt))}
                </time>
              </div>
              <button type='button' className='btn btn-ghost btn-sm btn-square' aria-label={`Izmijeni: ${a.naziv}`} onClick={() => setForma({ zapis: a })}>
                <MdEdit size={20} />
              </button>
              <button type='button' className='btn btn-ghost btn-sm btn-square text-error' aria-label={`Obriši: ${a.naziv}`} onClick={() => setBrisanje(a)}>
                <MdDelete size={20} />
              </button>
            </li>
          ))}
        </ul>
      )}

      <button type='button' className='fixed z-30 shadow-lg btn btn-primary btn-circle btn-lg bottom-20 right-4 lg:bottom-6' aria-label='Dodaj aktivnost' onClick={() => setForma({})}>
        <MdAdd size={30} />
      </button>

      {forma && <AktivnostForma put={tip} zapis={forma.zapis} onClose={() => setForma(null)} />}
      {brisanje && (
        <Potvrda
          tekst={`Obrisati aktivnost "${brisanje.naziv}"?`}
          brisi={() => obrisi({ put: tip, id: brisanje._id })}
          onClose={() => setBrisanje(null)}
        />
      )}
    </Layout>
  )
}

const Aktivnosti = ({ tip }) => {
  const { naziv } = AKTIVNOSTI.find((a) => a.tip === tip)
  return <Lista key={tip} tip={tip} naziv={naziv} />
}

export const getStaticPaths = () => ({
  paths: AKTIVNOSTI.map(({ tip }) => ({ params: { tip } })),
  fallback: false,
})
export const getStaticProps = ({ params }) => ({ props: { tip: params.tip } })

Aktivnosti.auth = true
export default Aktivnosti
