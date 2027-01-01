import { useState } from 'react'
import { toast } from 'react-toastify'
import { useCreateMutation, useUpdateMutation } from '../redux/api'
import Modal from './Modal'

const ActivityForm = ({ path, item, onClose }) => {
  const [form, setForm] = useState({
    title: item?.title ?? '',
    description: item?.description ?? '',
    done: item?.done ?? false,
  })
  const [create, { isLoading: creating }] = useCreateMutation()
  const [update, { isLoading: updating }] = useUpdateMutation()

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.title.trim() || !form.description.trim()) {
      toast.error('Popunite sva polja.')
      return
    }
    try {
      await (item
        ? update({ path, id: item.id, data: form })
        : create({ path, data: form })
      ).unwrap()
      onClose()
    } catch {
      toast.error('Spremanje nije uspjelo.')
    }
  }

  return (
    <Modal title={item ? 'Izmijeni aktivnost' : 'Nova aktivnost'} onClose={onClose}>
      <form onSubmit={handleSubmit} className='space-y-3'>
        <label className='block'>
          <span className='text-sm font-semibold'>Naziv aktivnosti</span>
          <input className='w-full input input-bordered' name='title' value={form.title} onChange={handleChange} required />
        </label>
        <label className='block'>
          <span className='text-sm font-semibold'>Opis</span>
          <textarea className='w-full h-28 textarea textarea-bordered' name='description' value={form.description} onChange={handleChange} required />
        </label>
        <label className='flex items-center gap-3'>
          <input type='checkbox' className='checkbox checkbox-primary' name='done' checked={form.done} onChange={handleChange} />
          Završeno
        </label>
        <div className='modal-action'>
          <button type='button' className='btn' onClick={onClose}>
            Odustani
          </button>
          <button className='btn btn-primary' disabled={creating || updating}>
            {item ? 'Spremi' : 'Dodaj'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default ActivityForm
