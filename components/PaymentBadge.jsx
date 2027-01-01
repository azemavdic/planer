import { MdCheck, MdSchedule } from 'react-icons/md'

// Text stays in the base color so it is readable in both themes.
const PaymentBadge = ({ paid }) => {
  const Icon = paid ? MdCheck : MdSchedule
  return (
    <span
      className={`inline-flex items-center gap-1.5 w-28 shrink-0 py-1 pl-1 pr-2 text-xs font-semibold border rounded-full ${
        paid ? 'border-success/40 bg-success/15' : 'border-warning/50 bg-warning/15'
      }`}
    >
      <span
        className={`flex items-center justify-center w-5 h-5 rounded-full text-slate-900 ${
          paid ? 'bg-success' : 'bg-warning'
        }`}
      >
        <Icon size={14} aria-hidden />
      </span>
      {paid ? 'Plaćeno' : 'Neplaćeno'}
    </span>
  )
}

export default PaymentBadge
