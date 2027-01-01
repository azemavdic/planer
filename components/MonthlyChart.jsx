import { useState } from 'react'
import { MONTHS, formatMoney } from '../lib/bills'

// Single series: amount per month. The table below shows the same data.
const MonthlyChart = ({ amounts, title }) => {
  const [selected, setSelected] = useState(null)
  const max = Math.max(...amounts)
  if (!max) return null

  return (
    <figure className='p-4 shadow-sm rounded-box bg-base-100'>
      <figcaption className='mb-1 text-sm font-semibold'>{title}</figcaption>
      <p className='mb-3 text-xs text-base-content/70'>
        {selected === null ? `Najviše: ${formatMoney(max)}` : `${MONTHS[selected]}: ${formatMoney(amounts[selected])}`}
      </p>
      <div className='flex items-end h-32 gap-0.5 border-b border-base-300'>
        {amounts.map((amount, i) => (
          <div
            key={MONTHS[i]}
            className='flex items-end justify-center flex-1 h-full hover:bg-base-200'
            onMouseEnter={() => setSelected(i)}
            onMouseLeave={() => setSelected(null)}
            onFocus={() => setSelected(i)}
            onBlur={() => setSelected(null)}
            tabIndex={0}
            role='img'
            aria-label={`${MONTHS[i]}: ${formatMoney(amount)}`}
          >
            <div className='w-full max-w-6 rounded-t bg-primary' style={{ height: `${(amount / max) * 100}%` }} />
          </div>
        ))}
      </div>
      <div className='flex gap-0.5 mt-1 text-xs text-base-content/70' aria-hidden>
        {MONTHS.map((m) => (
          <span key={m} className='flex-1 text-center'>{m.slice(0, 1)}</span>
        ))}
      </div>
    </figure>
  )
}

export default MonthlyChart
