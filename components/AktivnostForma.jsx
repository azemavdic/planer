import { useState } from 'react'
import { toast } from 'react-toastify'
import { useDodajMutation, useIzmijeniMutation } from '../redux/api'
import Modal from './Modal'

const AktivnostForma = ({ put, zapis, onClose }) => {
  const [podaci, setPodaci] = useState({
    naziv: zapis?.naziv ?? '',
    opis: zapis?.opis ?? '',
    zavrsen: zapis?.zavrsen ?? false,
  })
  const [dodaj, { isLoading: dodaje }] = useDodajMutation()
  const [izmijeni, { isLoading: mijenja }] = useIzmijeniMutation()

  const promjena = (e) => {
    const { name, value, checked, type } = e.target
    setPodaci((p) => ({ ...p, [name]: type === 'checkbox' ? checked : value }))
  }

  const posalji = async (e) => {
    e.preventDefault()
    if (!podaci.naziv.trim() || !podaci.opis.trim()) {
      toast.error('Popunite sva polja.')
      return
    }
    try {
      await (zapis
        ? izmijeni({ put, id: zapis._id, podaci })
        : dodaj({ put, podaci })
      ).unwrap()
      onClose()
    } catch {
      toast.error('Spremanje nije uspjelo.')
    }
  }

  return (
    <Modal naslov={zapis ? 'Izmijeni aktivnost' : 'Nova aktivnost'} onClose={onClose}>
      <form onSubmit={posalji} className='space-y-3'>
        <label className='block'>
          <span className='text-sm font-semibold'>Naziv aktivnosti</span>
          <input className='w-full input input-bordered' name='naziv' value={podaci.naziv} onChange={promjena} required />
        </label>
        <label className='block'>
          <span className='text-sm font-semibold'>Opis</span>
          <textarea className='w-full h-28 textarea textarea-bordered' name='opis' value={podaci.opis} onChange={promjena} required />
        </label>
        <label className='flex items-center gap-3'>
          <input type='checkbox' className='checkbox checkbox-primary' name='zavrsen' checked={podaci.zavrsen} onChange={promjena} />
          Završeno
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

export default AktivnostForma
