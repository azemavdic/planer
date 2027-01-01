import { useState } from 'react'
import { toast } from 'react-toastify'
import { MdAdd, MdEdit, MdDelete } from 'react-icons/md'
import Layout from '../../components/Layout'
import MonthlyChart from '../../components/MonthlyChart'
import BillForm from '../../components/BillForm'
import ConfirmDelete from '../../components/ConfirmDelete'
import { Loading, LoadError, Empty } from '../../components/Status'
import { BILLS } from '../../data/categories'
import { useListQuery, useUpdateMutation, useRemoveMutation } from '../../redux/api'
import { formatMoney, monthName, sumAmounts, sortByPeriod, totalsByMonth } from '../../lib/bills'

const BillList = ({ type, label }) => {
  const path = `bills/${type}`
  const { data = [], isLoading, isError, refetch } = useListQuery(path)
  const [update] = useUpdateMutation()
  const [remove] = useRemoveMutation()
  const [selectedYear, setSelectedYear] = useState(null)
  const [form, setForm] = useState(null)
  const [toDelete, setToDelete] = useState(null)

  const years = [...new Set(data.map((b) => b.year))].sort((a, b) => b - a)
  const year = years.includes(selectedYear) ? selectedYear : years[0]
  const bills = sortByPeriod(data.filter((b) => b.year === year))

  const togglePaid = async (bill) => {
    try {
      await update({ path, id: bill.id, data: { paid: !bill.paid } }).unwrap()
    } catch {
      toast.error('Izmjena nije uspjela.')
    }
  }

  return (
    <Layout title={label}>
      {isLoading ? (
        <Loading />
      ) : isError ? (
        <LoadError onRetry={refetch} />
      ) : data.length === 0 ? (
        <Empty>Još nema računa. Dodajte prvi dugmetom +.</Empty>
      ) : (
        <div className='space-y-4'>
          <div className='flex flex-wrap items-end justify-between gap-3'>
            <label>
              <span className='block text-sm font-semibold'>Godina</span>
              <select className='select select-bordered select-sm' value={year} onChange={(e) => setSelectedYear(Number(e.target.value))}>
                {years.map((y) => (
                  <option key={y}>{y}</option>
                ))}
              </select>
            </label>
            <p className='text-right'>
              <span className='block text-sm text-base-content/70'>Ukupno za {year}.</span>
              <span className='text-2xl font-bold'>{formatMoney(sumAmounts(bills))}</span>
            </p>
          </div>

          <MonthlyChart amounts={totalsByMonth(data, year)} title={`${label} po mjesecima, ${year}.`} />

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
                {bills.map((bill) => (
                  <tr key={bill.id}>
                    <td>{monthName(bill.month)}</td>
                    <td className='text-right whitespace-nowrap tabular-nums'>{formatMoney(bill.amount)}</td>
                    <td className='text-center'>
                      <input type='checkbox' className='checkbox checkbox-primary checkbox-sm' checked={bill.paid} onChange={() => togglePaid(bill)} aria-label={`Plaćeno: ${monthName(bill.month)}`} />
                    </td>
                    <td className='text-right whitespace-nowrap'>
                      <button type='button' className='btn btn-ghost btn-sm btn-square' aria-label={`Izmijeni: ${monthName(bill.month)}`} onClick={() => setForm({ item: bill })}>
                        <MdEdit size={18} />
                      </button>
                      <button type='button' className='btn btn-ghost btn-sm btn-square text-error' aria-label={`Obriši: ${monthName(bill.month)}`} onClick={() => setToDelete(bill)}>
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

      <button type='button' className='fixed z-30 shadow-lg btn btn-primary btn-circle btn-lg bottom-20 right-4 lg:bottom-6' aria-label='Dodaj račun' onClick={() => setForm({})}>
        <MdAdd size={30} />
      </button>

      {form && <BillForm path={path} item={form.item} onClose={() => setForm(null)} />}
      {toDelete && (
        <ConfirmDelete
          text={`Obrisati račun za ${monthName(toDelete.month)} (${formatMoney(toDelete.amount)})?`}
          onConfirm={() => remove({ path, id: toDelete.id })}
          onClose={() => setToDelete(null)}
        />
      )}
    </Layout>
  )
}

const BillPage = ({ type }) => {
  const { label } = BILLS.find((b) => b.type === type)
  return <BillList key={type} type={type} label={label} />
}

export const getStaticPaths = () => ({
  paths: BILLS.map(({ type }) => ({ params: { type } })),
  fallback: false,
})
export const getStaticProps = ({ params }) => ({ props: { type: params.type } })

BillPage.auth = true
export default BillPage
