import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'

const AuthForm = ({ title, fields, buttonLabel, link, onSubmit }) => {
  const router = useRouter()
  const { data: session } = useSession()
  const [busy, setBusy] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    if (session) router.replace('/')
  }, [session, router])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setErrorMessage('')
    try {
      await onSubmit(Object.fromEntries(new FormData(e.target)))
    } catch (error) {
      setErrorMessage(error.message)
    }
    setBusy(false)
  }

  return (
    <main className='flex items-center justify-center min-h-screen p-4 bg-gradient-to-br from-primary to-neutral'>
      <Head>
        <title>{`${title} · Planer`}</title>
      </Head>
      <form onSubmit={handleSubmit} className='w-full max-w-sm p-8 space-y-4 shadow-xl rounded-box bg-base-100'>
        <h1 className='text-2xl font-bold text-center'>{title}</h1>
        {fields.map(({ label, ...props }) => (
          <label key={props.name} className='block'>
            <span className='text-sm font-semibold'>{label}</span>
            <input className='w-full input input-bordered' required {...props} />
          </label>
        ))}
        {errorMessage && (
          <p className='text-sm text-error' role='alert'>
            {errorMessage}
          </p>
        )}
        <button className='w-full btn btn-primary' disabled={busy}>
          {buttonLabel}
        </button>
        <p className='text-sm text-center'>
          <Link href={link.href} className='link link-primary'>
            {link.text}
          </Link>
        </p>
      </form>
    </main>
  )
}

export default AuthForm
