import { useState } from 'react'
import { toast } from 'react-toastify'
import { useCreateMutation, useUpdateMutation } from '../redux/api'
import { MONTHS, parseAmount, previousPeriod } from '../lib/bills'
import Modal from './Modal'

const BillForm = ({ path, item, onClose }) => {
  const period = previousPeriod()
  const [form, setForm] = useState({
    amount: item ? String(item.amount).replace('.', ',') : '',
    month: item?.month ?? period.month,
    year: item?.year ?? period.year,
    paid: item?.paid ?? false,
  })
  const [create, { isLoading: creating }] = useCreateMutation()
  const [update, { isLoading: updating }] = useUpdateMutation()

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const data = {
      ...form,
      amount: parseAmount(form.amount),
      month: Number(form.month),
      year: Number(form.year),
    }
    if (!(data.amount > 0)) {
      toast.error('Upišite iznos veći od 0, npr. 42,50.')
      return
    }
    try {
      await (item
        ? update({ path, id: item.id, data })
        : create({ path, data })
      ).unwrap()
      onClose()
    } catch {
      toast.error('Spremanje nije uspjelo.')
    }
  }

  return (
    <Modal title={item ? 'Izmijeni račun' : 'Novi račun'} onClose={onClose}>
      <form onSubmit={handleSubmit} className='space-y-3'>
        <label className='block'>
          <span className='text-sm font-semibold'>Iznos (KM)</span>
          <input className='w-full input input-bordered' type='text' inputMode='decimal' placeholder='0,00' name='amount' value={form.amount} onChange={handleChange} required />
        </label>
        <div className='flex gap-3'>
          <label className='flex-1'>
            <span className='text-sm font-semibold'>Mjesec</span>
            <select className='w-full select select-bordered' name='month' value={form.month} onChange={handleChange}>
              {MONTHS.map((name, index) => (
                <option key={name} value={index + 1}>{name}</option>
              ))}
            </select>
          </label>
          <label className='w-28'>
            <span className='text-sm font-semibold'>Godina</span>
            <input className='w-full input input-bordered' type='number' min='2000' max='2100' name='year' value={form.year} onChange={handleChange} required />
          </label>
        </div>
        <label className='flex items-center gap-3'>
          <input type='checkbox' className='checkbox checkbox-primary' name='paid' checked={form.paid} onChange={handleChange} />
          Plaćeno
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

export default BillForm
