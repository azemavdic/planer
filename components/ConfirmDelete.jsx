import { useState } from 'react'
import { toast } from 'react-toastify'
import Modal from './Modal'

// Delete confirmation: success is reported only once the server confirms it.
const ConfirmDelete = ({ text, onConfirm, onClose }) => {
  const [busy, setBusy] = useState(false)

  const confirm = async () => {
    setBusy(true)
    try {
      await onConfirm().unwrap()
      toast.success('Obrisano.')
      onClose()
    } catch {
      toast.error('Brisanje nije uspjelo.')
      setBusy(false)
    }
  }

  return (
    <Modal title='Jeste li sigurni?' onClose={onClose}>
      <p className='break-words'>{text}</p>
      <div className='modal-action'>
        <button type='button' className='btn' onClick={onClose}>
          Odustani
        </button>
        <button type='button' className='btn btn-error' disabled={busy} onClick={confirm}>
          Obriši
        </button>
      </div>
    </Modal>
  )
}

export default ConfirmDelete
