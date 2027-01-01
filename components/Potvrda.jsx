import { useState } from 'react'
import { toast } from 'react-toastify'
import Modal from './Modal'

// Potvrda brisanja: uspjeh se javlja tek kad server potvrdi.
const Potvrda = ({ tekst, brisi, onClose }) => {
  const [radi, setRadi] = useState(false)

  const potvrdi = async () => {
    setRadi(true)
    try {
      await brisi().unwrap()
      toast.success('Obrisano.')
      onClose()
    } catch {
      toast.error('Brisanje nije uspjelo.')
      setRadi(false)
    }
  }

  return (
    <Modal naslov='Jeste li sigurni?' onClose={onClose}>
      <p className='break-words'>{tekst}</p>
      <div className='modal-action'>
        <button type='button' className='btn' onClick={onClose}>
          Odustani
        </button>
        <button type='button' className='btn btn-error' disabled={radi} onClick={potvrdi}>
          Obriši
        </button>
      </div>
    </Modal>
  )
}

export default Potvrda
