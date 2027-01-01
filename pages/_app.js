import Head from 'next/head'
import { Provider } from 'react-redux'
import { SessionProvider, useSession } from 'next-auth/react'
import { useRouter } from 'next/router'
import { ToastContainer } from 'react-toastify'
import { store } from '../redux/store'
import { Ucitavanje } from '../components/Stanje'
import 'react-toastify/dist/ReactToastify.css'
import '../styles/globals.css'

function Auth({ children }) {
  const router = useRouter()
  const { data: session } = useSession({
    required: true,
    onUnauthenticated() {
      router.push('/auth/prijava')
    },
  })
  return session?.user ? children : <Ucitavanje />
}

function MyApp({ Component, pageProps: { session, ...pageProps } }) {
  const stranica = <Component {...pageProps} />
  return (
    <Provider store={store}>
      <SessionProvider session={session}>
        <Head>
          <meta name='viewport' content='width=device-width, initial-scale=1' />
        </Head>
        {Component.auth ? <Auth>{stranica}</Auth> : stranica}
        <ToastContainer position='top-center' autoClose={3000} />
      </SessionProvider>
    </Provider>
  )
}

export default MyApp
