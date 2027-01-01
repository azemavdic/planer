import { useEffect, useRef } from 'react'

// Nativni <dialog>: Escape, zadržavanje fokusa i klik van prozora.
const Modal = ({ naslov, onClose, children }) => {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog.open) dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog
      ref={ref}
      className='modal modal-bottom sm:modal-middle'
      aria-label={naslov}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className='modal-box'>
        <h2 className='mb-4 text-lg font-bold'>{naslov}</h2>
        {children}
      </div>
    </dialog>
  )
}

export default Modal
