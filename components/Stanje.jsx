export const Ucitavanje = () => (
  <div className='flex justify-center p-10' role='status' aria-label='Učitavanje'>
    <span className='loading loading-spinner loading-lg text-primary'></span>
  </div>
)

export const Greska = ({ ponovo }) => (
  <div className='alert alert-error' role='alert'>
    <span>Podaci se ne mogu učitati.</span>
    <button type='button' className='btn btn-sm' onClick={ponovo}>
      Pokušaj ponovo
    </button>
  </div>
)

export const Prazno = ({ children }) => (
  <p className='p-8 text-center rounded-box bg-base-100 text-base-content/70'>
    {children}
  </p>
)
