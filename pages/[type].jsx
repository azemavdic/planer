import { useState } from 'react'
import { toast } from 'react-toastify'
import { MdAdd, MdEdit, MdDelete } from 'react-icons/md'
import Layout from '../components/Layout'
import ActivityForm from '../components/ActivityForm'
import ConfirmDelete from '../components/ConfirmDelete'
import { Loading, LoadError, Empty } from '../components/Status'
import { ACTIVITIES } from '../data/categories'
import { useListQuery, useUpdateMutation, useRemoveMutation } from '../redux/api'

const FILTERS = [
  { id: 'all', label: 'Sve', test: () => true },
  { id: 'open', label: 'Nezavršene', test: (a) => !a.done },
  { id: 'done', label: 'Završene', test: (a) => a.done },
]

const dateFormat = new Intl.DateTimeFormat('hr-HR', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
})

const ActivityList = ({ type, label }) => {
  const { data = [], isLoading, isError, refetch } = useListQuery(type)
  const [update] = useUpdateMutation()
  const [remove] = useRemoveMutation()
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [form, setForm] = useState(null) // { item } or null
  const [toDelete, setToDelete] = useState(null)

  const term = search.trim().toLowerCase()
  const matches = data.filter((a) =>
    `${a.title} ${a.description}`.toLowerCase().includes(term)
  )
  const visible = matches.filter(FILTERS.find((f) => f.id === filter).test)

  const toggleDone = async (a) => {
    try {
      await update({ path: type, id: a.id, data: { done: !a.done } }).unwrap()
    } catch {
      toast.error('Izmjena nije uspjela.')
    }
  }

  return (
    <Layout title={label}>
      <div className='flex flex-col gap-3 mb-4 sm:flex-row sm:items-center sm:justify-between'>
        <div role='group' aria-label='Filter' className='join'>
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type='button'
              aria-pressed={filter === f.id}
              className={`join-item btn btn-sm ${filter === f.id ? 'btn-primary' : ''}`}
              onClick={() => setFilter(f.id)}
            >
              {f.label} ({matches.filter(f.test).length})
            </button>
          ))}
        </div>
        <input
          type='search'
          className='w-full input input-bordered input-sm sm:w-64'
          placeholder='Pretraga'
          aria-label='Pretraga'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {isLoading ? (
        <Loading />
      ) : isError ? (
        <LoadError onRetry={refetch} />
      ) : visible.length === 0 ? (
        <Empty>
          {data.length === 0 ? 'Još nema aktivnosti. Dodajte prvu dugmetom +.' : 'Nema rezultata.'}
        </Empty>
      ) : (
        <ul className='space-y-3'>
          {visible.map((a) => (
            <li key={a.id} className='flex items-start gap-3 p-4 shadow-sm rounded-box bg-base-100'>
              <input
                type='checkbox'
                className='mt-1 checkbox checkbox-primary'
                checked={a.done}
                onChange={() => toggleDone(a)}
                aria-label={`Završeno: ${a.title}`}
              />
              <div className='flex-1 min-w-0 break-words'>
                <h2 className={`font-semibold ${a.done ? 'line-through text-base-content/60' : ''}`}>{a.title}</h2>
                <p className='whitespace-pre-line'>{a.description}</p>
                <time className='text-xs text-base-content/60' dateTime={a.createdAt}>
                  {dateFormat.format(new Date(a.createdAt))}
                </time>
              </div>
              <button type='button' className='btn btn-ghost btn-sm btn-square' aria-label={`Izmijeni: ${a.title}`} onClick={() => setForm({ item: a })}>
                <MdEdit size={20} />
              </button>
              <button type='button' className='btn btn-ghost btn-sm btn-square text-error' aria-label={`Obriši: ${a.title}`} onClick={() => setToDelete(a)}>
                <MdDelete size={20} />
              </button>
            </li>
          ))}
        </ul>
      )}

      <button type='button' className='fixed z-30 shadow-lg btn btn-primary btn-circle btn-lg bottom-20 right-4 lg:bottom-6' aria-label='Dodaj aktivnost' onClick={() => setForm({})}>
        <MdAdd size={30} />
      </button>

      {form && <ActivityForm path={type} item={form.item} onClose={() => setForm(null)} />}
      {toDelete && (
        <ConfirmDelete
          text={`Obrisati aktivnost "${toDelete.title}"?`}
          onConfirm={() => remove({ path: type, id: toDelete.id })}
          onClose={() => setToDelete(null)}
        />
      )}
    </Layout>
  )
}

const ActivityPage = ({ type }) => {
  const { label } = ACTIVITIES.find((a) => a.type === type)
  return <ActivityList key={type} type={type} label={label} />
}

export const getStaticPaths = () => ({
  paths: ACTIVITIES.map(({ type }) => ({ params: { type } })),
  fallback: false,
})
export const getStaticProps = ({ params }) => ({ props: { type: params.type } })

ActivityPage.auth = true
export default ActivityPage
