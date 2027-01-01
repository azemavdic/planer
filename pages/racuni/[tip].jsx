import { useState } from 'react'
import { toast } from 'react-toastify'
import { MdAdd, MdEdit, MdDelete } from 'react-icons/md'
import Layout from '../../components/Layout'
import Grafikon from '../../components/Grafikon'
import RacunForma from '../../components/RacunForma'
import Potvrda from '../../components/Potvrda'
import { Ucitavanje, Greska, Prazno } from '../../components/Stanje'
import { RACUNI } from '../../data/kategorije'
import { useListaQuery, useIzmijeniMutation, useObrisiMutation } from '../../redux/api'
import { km, zbir, poPeriodu, poMjesecima, godinaRacuna } from '../../lib/racuni'

const Pregled = ({ tip, naziv }) => {
  const put = `racun/${tip}`
  const { data = [], isLoading, isError, refetch } = useListaQuery(put)
  const [izmijeni] = useIzmijeniMutation()
  const [obrisi] = useObrisiMutation()
  const [odabrana, setOdabrana] = useState(null)
  const [forma, setForma] = useState(null)
  const [brisanje, setBrisanje] = useState(null)

  const godine = [...new Set(data.map(godinaRacuna))].sort((a, b) => b - a)
  const godina = godine.includes(odabrana) ? odabrana : godine[0]
  const racuni = poPeriodu(data.filter((r) => godinaRacuna(r) === godina))

  const oznaci = async (r) => {
    try {
      await izmijeni({ put, id: r._id, podaci: { placeno: !r.placeno } }).unwrap()
    } catch {
      toast.error('Izmjena nije uspjela.')
    }
  }

  return (
    <Layout naslov={naziv}>
      {isLoading ? (
        <Ucitavanje />
      ) : isError ? (
        <Greska ponovo={refetch} />
      ) : data.length === 0 ? (
        <Prazno>Još nema računa. Dodajte prvi dugmetom +.</Prazno>
      ) : (
        <div className='space-y-4'>
          <div className='flex flex-wrap items-end justify-between gap-3'>
            <label>
              <span className='block text-sm font-semibold'>Godina</span>
              <select className='select select-bordered select-sm' value={godina} onChange={(e) => setOdabrana(Number(e.target.value))}>
                {godine.map((g) => (
                  <option key={g}>{g}</option>
                ))}
              </select>
            </label>
            <p className='text-right'>
              <span className='block text-sm text-base-content/70'>Ukupno za {godina}.</span>
              <span className='text-2xl font-bold'>{km(zbir(racuni))}</span>
            </p>
          </div>

          <Grafikon iznosi={poMjesecima(data, godina)} naslov={`${naziv} po mjesecima, ${godina}.`} />

          <div className='overflow-x-auto shadow-sm rounded-box bg-base-100'>
            <table className='table'>
              <thead>
                <tr>
                  <th>Mjesec</th>
                  <th className='text-right'>Iznos</th>
                  <th className='text-center'>Plaćeno</th>
                  <th>
                    <span className='sr-only'>Akcije</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {racuni.map((r) => (
                  <tr key={r._id}>
                    <td>{r.mjesec}</td>
                    <td className='text-right whitespace-nowrap tabular-nums'>{km(r.iznos)}</td>
                    <td className='text-center'>
                      <input type='checkbox' className='checkbox checkbox-primary checkbox-sm' checked={Boolean(r.placeno)} onChange={() => oznaci(r)} aria-label={`Plaćeno: ${r.mjesec}`} />
                    </td>
                    <td className='text-right whitespace-nowrap'>
                      <button type='button' className='btn btn-ghost btn-sm btn-square' aria-label={`Izmijeni: ${r.mjesec}`} onClick={() => setForma({ zapis: r })}>
                        <MdEdit size={18} />
                      </button>
                      <button type='button' className='btn btn-ghost btn-sm btn-square text-error' aria-label={`Obriši: ${r.mjesec}`} onClick={() => setBrisanje(r)}>
                        <MdDelete size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <button type='button' className='fixed z-30 shadow-lg btn btn-primary btn-circle btn-lg bottom-20 right-4 lg:bottom-6' aria-label='Dodaj račun' onClick={() => setForma({})}>
        <MdAdd size={30} />
      </button>

      {forma && <RacunForma put={put} zapis={forma.zapis} onClose={() => setForma(null)} />}
      {brisanje && (
        <Potvrda
          tekst={`Obrisati račun za ${brisanje.mjesec} (${km(brisanje.iznos)})?`}
          brisi={() => obrisi({ put, id: brisanje._id })}
          onClose={() => setBrisanje(null)}
        />
      )}
    </Layout>
  )
}

const Racun = ({ tip }) => {
  const { naziv } = RACUNI.find((r) => r.tip === tip)
  return <Pregled key={tip} tip={tip} naziv={naziv} />
}

export const getStaticPaths = () => ({
  paths: RACUNI.map(({ tip }) => ({ params: { tip } })),
  fallback: false,
})
export const getStaticProps = ({ params }) => ({ props: { tip: params.tip } })

Racun.auth = true
export default Racun
