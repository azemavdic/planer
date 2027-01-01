import Link from 'next/link'
import Layout from '../../components/Layout'
import { BILLS } from '../../data/categories'
import { useListQuery } from '../../redux/api'
import { formatMoney, monthName, sortByPeriod } from '../../lib/bills'

const BillCard = ({ type, label, Icon }) => {
  const { data, isError } = useListQuery(`bills/${type}`)
  const latest = data && sortByPeriod(data)[0]

  return (
    <Link href={`/bills/${type}`} className='flex items-center gap-4 p-4 transition shadow-sm rounded-box bg-base-100 hover:shadow-md'>
      <span className='p-3 rounded-full bg-primary/10 text-primary'>
        <Icon size={24} aria-hidden />
      </span>
      <span className='flex-1'>
        <span className='block font-semibold'>{label}</span>
        <span className='block text-sm text-base-content/70'>
          {isError
            ? 'Greška pri učitavanju'
            : !data
              ? 'Učitavanje…'
              : latest
                ? `${monthName(latest.month)} ${latest.year}.`
                : 'Nema unosa'}
        </span>
      </span>
      {latest && <span className='font-bold'>{formatMoney(latest.amount)}</span>}
    </Link>
  )
}

const BillsPage = () => (
  <Layout title='Računi'>
    <div className='grid gap-3 sm:grid-cols-2'>
      {BILLS.map((bill) => (
        <BillCard key={bill.type} {...bill} />
      ))}
    </div>
  </Layout>
)

BillsPage.auth = true
export default BillsPage
