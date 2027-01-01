import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { signOut, useSession } from 'next-auth/react'
import { useDispatch } from 'react-redux'
import { MdHome, MdLogout, MdDarkMode } from 'react-icons/md'
import { RiBillFill } from 'react-icons/ri'
import { AKTIVNOSTI } from '../data/kategorije'
import { api, useListaQuery } from '../redux/api'

const MENI = [
  { href: '/', naziv: 'Početna', Ikona: MdHome },
  ...AKTIVNOSTI.map((a) => ({ ...a, href: `/${a.tip}` })),
  { href: '/racuni', naziv: 'Računi', Ikona: RiBillFill },
]

const promijeniTemu = () => {
  const html = document.documentElement
  const tema = html.dataset.theme === 'planer-tamna' ? 'planer' : 'planer-tamna'
  html.dataset.theme = tema
  localStorage.setItem('tema', tema)
}

const Brojac = ({ tip }) => {
  const { data = [] } = useListaQuery(tip)
  const broj = data.filter((a) => !a.zavrsen).length
  if (!broj) return null
  return (
    <span className='badge badge-sm badge-warning'>
      {broj}
      <span className='sr-only'> nezavršenih</span>
    </span>
  )
}

const Layout = ({ naslov, children }) => {
  const router = useRouter()
  const dispatch = useDispatch()
  const { data: session } = useSession()
  const putanja = router.asPath.split('?')[0]
  const aktivan = (href) =>
    href === '/' ? putanja === '/' : putanja.startsWith(href)

  const odjava = async () => {
    await signOut({ redirect: false })
    // obriši keširane podatke prethodnog korisnika
    dispatch(api.util.resetApiState())
    router.push('/auth/prijava')
  }

  const stavke = MENI.map(({ href, naziv, Ikona, tip }) => (
    <li key={href}>
      <Link href={href} aria-current={aktivan(href) ? 'page' : undefined} className={`text-base ${aktivan(href) ? 'active' : ''}`}>
        <Ikona size={22} aria-hidden />
        <span>{naziv}</span>
        {tip && <Brojac tip={tip} />}
      </Link>
    </li>
  ))

  // donja traka na mobitelu: pet jednakih kolona, brojač preko ikone
  const donje = MENI.map(({ href, naziv, Ikona, tip }) => (
    <li key={href} className='flex-1 min-w-0'>
      <Link href={href} aria-current={aktivan(href) ? 'page' : undefined} className={`flex flex-col items-center gap-0.5 py-2 text-xs ${aktivan(href) ? 'text-primary font-bold' : ''}`}>
        <span className='relative'>
          <Ikona size={24} aria-hidden />
          {tip && (
            <span className='absolute -top-1 left-4'>
              <Brojac tip={tip} />
            </span>
          )}
        </span>
        <span>{naziv}</span>
      </Link>
    </li>
  ))

  return (
    <div className='min-h-screen bg-base-200 lg:pl-60'>
      <Head>
        <title>{`${naslov} · Planer`}</title>
      </Head>
      <nav aria-label='Glavni meni' className='fixed inset-y-0 left-0 hidden w-60 border-r border-base-300 bg-base-100 lg:block'>
        <p className='p-6 text-2xl font-bold text-primary'>Planer</p>
        <ul className='w-full gap-1 menu'>{stavke}</ul>
      </nav>
      <header className='sticky top-0 z-30 navbar gap-2 border-b border-base-300 bg-base-100 px-4'>
        <h1 className='flex-1 text-xl font-bold'>{naslov}</h1>
        <span className='hidden text-sm sm:inline'>{session?.user?.name}</span>
        <button type='button' className='btn btn-ghost btn-circle' onClick={promijeniTemu} aria-label='Promijeni temu'>
          <MdDarkMode size={22} />
        </button>
        <button type='button' className='btn btn-ghost btn-circle' onClick={odjava} aria-label='Odjava' title='Odjava'>
          <MdLogout size={22} />
        </button>
      </header>
      <main className='max-w-4xl p-4 mx-auto pb-28 lg:pb-10'>{children}</main>
      <nav aria-label='Glavni meni' className='fixed inset-x-0 bottom-0 z-40 border-t border-base-300 bg-base-100 lg:hidden'>
        <ul className='flex'>{donje}</ul>
      </nav>
    </div>
  )
}

export default Layout
