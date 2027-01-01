import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { signOut, useSession } from 'next-auth/react'
import { useDispatch } from 'react-redux'
import { MdHome, MdLogout, MdDarkMode } from 'react-icons/md'
import { RiBillFill } from 'react-icons/ri'
import { ACTIVITIES } from '../data/categories'
import { api, useListQuery } from '../redux/api'

const MENU = [
  { href: '/', label: 'Početna', Icon: MdHome },
  ...ACTIVITIES.map((a) => ({ ...a, href: `/${a.type}` })),
  { href: '/bills', label: 'Računi', Icon: RiBillFill },
]

const toggleTheme = () => {
  const html = document.documentElement
  const theme = html.dataset.theme === 'planer-dark' ? 'planer-light' : 'planer-dark'
  html.dataset.theme = theme
  localStorage.setItem('theme', theme)
}

const OpenCount = ({ type }) => {
  const { data = [] } = useListQuery(type)
  const count = data.filter((a) => !a.done).length
  if (!count) return null
  return (
    <span className='badge badge-sm badge-warning'>
      {count}
      <span className='sr-only'> nezavršenih</span>
    </span>
  )
}

const Layout = ({ title, children }) => {
  const router = useRouter()
  const dispatch = useDispatch()
  const { data: session } = useSession()
  const path = router.asPath.split('?')[0]
  const isActive = (href) => (href === '/' ? path === '/' : path.startsWith(href))

  const logout = async () => {
    await signOut({ redirect: false })
    // drop the previous user's cached data
    dispatch(api.util.resetApiState())
    router.push('/auth/login')
  }

  const sideItems = MENU.map(({ href, label, Icon, type }) => (
    <li key={href}>
      <Link href={href} aria-current={isActive(href) ? 'page' : undefined} className={`text-base ${isActive(href) ? 'active' : ''}`}>
        <Icon size={22} aria-hidden />
        <span>{label}</span>
        {type && <OpenCount type={type} />}
      </Link>
    </li>
  ))

  // mobile bottom bar: five equal columns, count shown over the icon
  const bottomItems = MENU.map(({ href, label, Icon, type }) => (
    <li key={href} className='flex-1 min-w-0'>
      <Link href={href} aria-current={isActive(href) ? 'page' : undefined} className={`flex flex-col items-center gap-0.5 py-2 text-xs ${isActive(href) ? 'text-primary font-bold' : ''}`}>
        <span className='relative'>
          <Icon size={24} aria-hidden />
          {type && (
            <span className='absolute -top-1 left-4'>
              <OpenCount type={type} />
            </span>
          )}
        </span>
        <span>{label}</span>
      </Link>
    </li>
  ))

  return (
    <div className='min-h-screen bg-base-200 lg:pl-60'>
      <Head>
        <title>{`${title} · Planer`}</title>
      </Head>
      <nav aria-label='Glavni meni' className='fixed inset-y-0 left-0 hidden w-60 border-r border-base-300 bg-base-100 lg:block'>
        <p className='p-6 text-2xl font-bold text-primary'>Planer</p>
        <ul className='w-full gap-1 menu'>{sideItems}</ul>
      </nav>
      <header className='sticky top-0 z-30 navbar gap-2 border-b border-base-300 bg-base-100 px-4'>
        <h1 className='flex-1 text-xl font-bold'>{title}</h1>
        <span className='hidden text-sm sm:inline'>{session?.user?.name}</span>
        <button type='button' className='btn btn-ghost btn-circle' onClick={toggleTheme} aria-label='Promijeni temu'>
          <MdDarkMode size={22} />
        </button>
        <button type='button' className='btn btn-ghost btn-circle' onClick={logout} aria-label='Odjava' title='Odjava'>
          <MdLogout size={22} />
        </button>
      </header>
      <main className='max-w-4xl p-4 mx-auto pb-28 lg:pb-10'>{children}</main>
      <nav aria-label='Glavni meni' className='fixed inset-x-0 bottom-0 z-40 border-t border-base-300 bg-base-100 lg:hidden'>
        <ul className='flex'>{bottomItems}</ul>
      </nav>
    </div>
  )
}

export default Layout
