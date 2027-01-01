import { useState } from 'react'
import { toast } from 'react-toastify'
import { useDodajMutation, useIzmijeniMutation } from '../redux/api'
import { MJESECI, godinaRacuna } from '../lib/racuni'
import Modal from './Modal'

const RacunForma = ({ put, zapis, onClose }) => {
  const danas = new Date()
  const [podaci, setPodaci] = useState({
    iznos: zapis?.iznos ?? '',
    mjesec: zapis?.mjesec ?? MJESECI[danas.getMonth()],
    godina: zapis ? godinaRacuna(zapis) : danas.getFullYear(),
    placeno: zapis?.placeno ?? false,
  })
  const [dodaj, { isLoading: dodaje }] = useDodajMutation()
  const [izmijeni, { isLoading: mijenja }] = useIzmijeniMutation()

  const promjena = (e) => {
    const { name, value, checked, type } = e.target
    setPodaci((p) => ({ ...p, [name]: type === 'checkbox' ? checked : value }))
  }

  const posalji = async (e) => {
    e.preventDefault()
    const tijelo = { ...podaci, iznos: Number(podaci.iznos), godina: Number(podaci.godina) }
    if (!(tijelo.iznos > 0)) {
      toast.error('Iznos mora biti veći od 0.')
      return
    }
    try {
      await (zapis
        ? izmijeni({ put, id: zapis._id, podaci: tijelo })
        : dodaj({ put, podaci: tijelo })
      ).unwrap()
      onClose()
    } catch {
      toast.error('Spremanje nije uspjelo.')
    }
  }

  return (
    <Modal naslov={zapis ? 'Izmijeni račun' : 'Novi račun'} onClose={onClose}>
      <form onSubmit={posalji} className='space-y-3'>
        <label className='block'>
          <span className='text-sm font-semibold'>Iznos (KM)</span>
          <input className='w-full input input-bordered' type='number' inputMode='decimal' step='0.01' min='0.01' name='iznos' value={podaci.iznos} onChange={promjena} required />
        </label>
        <div className='flex gap-3'>
          <label className='flex-1'>
            <span className='text-sm font-semibold'>Mjesec</span>
            <select className='w-full select select-bordered' name='mjesec' value={podaci.mjesec} onChange={promjena}>
              {MJESECI.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
          </label>
          <label className='w-28'>
            <span className='text-sm font-semibold'>Godina</span>
            <input className='w-full input input-bordered' type='number' min='2000' max='2100' name='godina' value={podaci.godina} onChange={promjena} required />
          </label>
        </div>
        <label className='flex items-center gap-3'>
          <input type='checkbox' className='checkbox checkbox-primary' name='placeno' checked={podaci.placeno} onChange={promjena} />
          Plaćeno
        </label>
        <div className='modal-action'>
          <button type='button' className='btn' onClick={onClose}>
            Odustani
          </button>
          <button className='btn btn-primary' disabled={dodaje || mijenja}>
            {zapis ? 'Spremi' : 'Dodaj'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default RacunForma
