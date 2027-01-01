import Head from 'next/head'
import PocetnaItem from '../components/pocetna/PocetnaItem'
import { pocetnaData } from '../data/pocetna'
import Layout from '../components/layout/Layout'
import { useSession } from 'next-auth/react'

export default function Home() {
  const { data: session } = useSession()
  const naziv = session?.user?.name || ''
  const ime = naziv.charAt(0).toUpperCase() + naziv.slice(1)
  return (
    <Layout>
      <div>
        <Head>
          <title>Planer Asko 2022</title>
        </Head>
        <h2 className='text-xl font-bold text-center p-4'>
          Dobrodošli u Planer{ime && `, ${ime}`}.
        </h2>
        <main>
          {pocetnaData.map((data) => (
            <PocetnaItem key={data.naziv} naziv={data.naziv} path={data.path} />
          ))}
        </main>
      </div>
    </Layout>
  )
}

Home.auth = true
