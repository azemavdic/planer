import Link from 'next/link'
import { useSession } from 'next-auth/react'
import Layout from '../components/Layout'
import { ACTIVITIES, BILLS } from '../data/categories'
import { useListQuery } from '../redux/api'
import { formatMoney, monthName, sumAmounts } from '../lib/bills'

const OpenTasks = ({ type, label, Icon }) => {
  const { data, isError } = useListQuery(type)
  const open = data?.filter((a) => !a.done) ?? []

  return (
    <Link href={`/${type}`} className='block min-w-0 p-4 transition shadow-sm rounded-box bg-base-100 hover:shadow-md'>
      <h3 className='flex items-center gap-2 font-semibold'>
        <Icon className='text-primary' aria-hidden />
        {label}
        {data && <span className='ml-auto badge'>{open.length}</span>}
      </h3>
      {isError ? (
        <p className='mt-2 text-sm text-error'>Greška pri učitavanju</p>
      ) : !data ? (
        <p className='mt-2 text-sm'>Učitavanje…</p>
      ) : open.length === 0 ? (
        <p className='mt-2 text-sm text-base-content/70'>Sve je završeno.</p>
      ) : (
        <ul className='mt-2 space-y-1 text-sm'>
          {open.slice(0, 3).map((a) => (
            <li key={a.id} className='truncate'>• {a.title}</li>
          ))}
          {open.length > 3 && <li className='text-base-content/70'>i još {open.length - 3}</li>}
        </ul>
      )}
    </Link>
  )
}

const CurrentBill = ({ type, label, Icon }) => {
  const { data } = useListQuery(`bills/${type}`)
  const today = new Date()
  const bills =
    data?.filter(
      (b) => b.month === today.getMonth() + 1 && b.year === today.getFullYear()
    ) ?? []
  const paid = bills.length > 0 && bills.every((b) => b.paid)

  return (
    <li>
      <Link href={`/bills/${type}`} className='flex items-center gap-3 px-4 py-3 hover:bg-base-200'>
        <Icon className='text-primary' aria-hidden />
        <span className='flex-1'>{label}</span>
        {bills.length > 0 ? (
          <>
            <span className='tabular-nums'>{formatMoney(sumAmounts(bills))}</span>
            <span className={`badge ${paid ? 'badge-success' : 'badge-warning'}`}>
              {paid ? 'plaćeno' : 'neplaćeno'}
            </span>
          </>
        ) : (
          <span className='text-sm text-base-content/60'>{data ? 'nije uneseno' : '…'}</span>
        )}
      </Link>
    </li>
  )
}

const HomePage = () => {
  const { data: session } = useSession()
  const name = session?.user?.name ?? ''
  const displayName = name.charAt(0).toUpperCase() + name.slice(1)
  const today = new Date()

  return (
    <Layout title='Početna'>
      <p className='mb-4 text-lg'>Dobrodošli{displayName && `, ${displayName}`}.</p>
      <h2 className='mb-2 font-bold'>Nezavršene aktivnosti</h2>
      <div className='grid gap-3 md:grid-cols-3'>
        {ACTIVITIES.map((a) => (
          <OpenTasks key={a.type} {...a} />
        ))}
      </div>
      <h2 className='mt-6 mb-2 font-bold'>
        Računi za {monthName(today.getMonth() + 1).toLowerCase()} {today.getFullYear()}.
      </h2>
      <ul className='overflow-hidden divide-y shadow-sm divide-base-200 rounded-box bg-base-100'>
        {BILLS.map((bill) => (
          <CurrentBill key={bill.type} {...bill} />
        ))}
      </ul>
    </Layout>
  )
}

HomePage.auth = true
export default HomePage
