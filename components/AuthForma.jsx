import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'

const AuthForma = ({ naslov, polja, dugme, veza, posalji }) => {
  const router = useRouter()
  const { data: session } = useSession()
  const [radi, setRadi] = useState(false)
  const [greska, setGreska] = useState('')

  useEffect(() => {
    if (session) router.replace('/')
  }, [session, router])

  const submit = async (e) => {
    e.preventDefault()
    setRadi(true)
    setGreska('')
    try {
      await posalji(Object.fromEntries(new FormData(e.target)))
    } catch (error) {
      setGreska(error.message)
    }
    setRadi(false)
  }

  return (
    <main className='flex items-center justify-center min-h-screen p-4 bg-gradient-to-br from-primary to-neutral'>
      <Head>
        <title>{`${naslov} · Planer`}</title>
      </Head>
      <form onSubmit={submit} className='w-full max-w-sm p-8 space-y-4 shadow-xl rounded-box bg-base-100'>
        <h1 className='text-2xl font-bold text-center'>{naslov}</h1>
        {polja.map(({ label, ...p }) => (
          <label key={p.name} className='block'>
            <span className='text-sm font-semibold'>{label}</span>
            <input className='w-full input input-bordered' required {...p} />
          </label>
        ))}
        {greska && (
          <p className='text-sm text-error' role='alert'>
            {greska}
          </p>
        )}
        <button className='w-full btn btn-primary' disabled={radi}>
          {dugme}
        </button>
        <p className='text-sm text-center'>
          <Link href={veza.href} className='link link-primary'>
            {veza.tekst}
          </Link>
        </p>
      </form>
    </main>
  )
}

export default AuthForma
