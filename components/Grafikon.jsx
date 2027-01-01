import { useState } from 'react'
import { MJESECI, km } from '../lib/racuni'

// Jedna serija: iznos po mjesecima. Tabela ispod daje iste podatke.
const Grafikon = ({ iznosi, naslov }) => {
  const [odabran, setOdabran] = useState(null)
  const max = Math.max(...iznosi)
  if (!max) return null

  return (
    <figure className='p-4 shadow-sm rounded-box bg-base-100'>
      <figcaption className='mb-1 text-sm font-semibold'>{naslov}</figcaption>
      <p className='mb-3 text-xs text-base-content/70'>
        {odabran === null ? `Najviše: ${km(max)}` : `${MJESECI[odabran]}: ${km(iznosi[odabran])}`}
      </p>
      <div className='flex items-end h-32 gap-0.5 border-b border-base-300'>
        {iznosi.map((iznos, i) => (
          <div
            key={MJESECI[i]}
            className='flex items-end justify-center flex-1 h-full hover:bg-base-200'
            onMouseEnter={() => setOdabran(i)}
            onMouseLeave={() => setOdabran(null)}
            onFocus={() => setOdabran(i)}
            onBlur={() => setOdabran(null)}
            tabIndex={0}
            role='img'
            aria-label={`${MJESECI[i]}: ${km(iznos)}`}
          >
            <div className='w-full max-w-6 rounded-t bg-primary' style={{ height: `${(iznos / max) * 100}%` }} />
          </div>
        ))}
      </div>
      <div className='flex gap-0.5 mt-1 text-xs text-base-content/70' aria-hidden>
        {MJESECI.map((m) => (
          <span key={m} className='flex-1 text-center'>{m.slice(0, 1)}</span>
        ))}
      </div>
    </figure>
  )
}

export default Grafikon
