// Kopira stare kolekcije (po vrsti) u 'aktivnosti' i 'troskovi'.
// Stare kolekcije se NE mijenjaju i ne brišu.
//
//   npm run migracija                  samo prikaže šta bi uradio
//   npm run migracija -- --primijeni   upiše (prije toga napraviti backup)
import mongoose from 'mongoose'

const AKTIVNOSTI = { kuca: 'kucas', mama: 'mamas', posao: 'posaos' }
const RACUNI = {
  struja: 'strujas', voda: 'vodas', smece: 'smeces',
  mobitel: 'mobitels', kablovska: 'kablovskas', iptv: 'iptvs',
}
const primijeni = process.argv.includes('--primijeni')
const ponovo = process.argv.includes('--ponovo')

if (!process.env.MONGODB) {
  console.error('Nedostaje MONGODB (u .env.local ili okruženju).')
  process.exit(1)
}
await mongoose.connect(process.env.MONGODB, { serverSelectionTimeoutMS: 5000 })
const db = mongoose.connection.db

try {
  const oznaka = await db.collection('migracije').findOne({ _id: 'spajanje' })
  if (oznaka && !ponovo) {
    // ponovno kopiranje bi vratilo zapise obrisane nakon migracije
    console.log(`Migracija je već urađena ${oznaka.datum.toISOString()}. Ništa nije mijenjano.`)
  } else {
    await kopiraj(AKTIVNOSTI, 'aktivnosti', (d) => ({ zavrsen: Boolean(d.zavrsen) }))
    await kopiraj(RACUNI, 'troskovi', (d) => ({
      godina: d.godina ?? (d.createdAt ?? d._id.getTimestamp()).getFullYear(),
      placeno: Boolean(d.placeno),
    }))
    if (primijeni) {
      await db.collection('migracije').updateOne(
        { _id: 'spajanje' },
        { $set: { datum: new Date() } },
        { upsert: true }
      )
    } else {
      console.log('\nProbni prolaz: ništa nije upisano. Za upis dodati --primijeni.')
    }
  }
} finally {
  await mongoose.disconnect()
}

async function kopiraj(izvori, cilj, dopuna) {
  for (const [tip, stara] of Object.entries(izvori)) {
    const zapisi = await db.collection(stara).find().toArray()
    const bezVlasnika = zapisi.filter((d) => !d.user).length
    let novih = 0
    if (primijeni && zapisi.length) {
      const rezultat = await db.collection(cilj).bulkWrite(
        zapisi.map(({ _id, naziv, ...d }) => ({
          updateOne: {
            filter: { _id },
            // računi nemaju vlastiti naziv, aktivnosti ga zadržavaju
            update: { $setOnInsert: { ...d, ...(cilj === 'aktivnosti' && { naziv }), ...dopuna({ _id, ...d }), tip } },
            upsert: true,
          },
        }))
      )
      novih = rezultat.upsertedCount
    }
    console.log(
      `${stara.padEnd(12)} -> ${cilj}: ${zapisi.length} zapisa` +
        (primijeni ? `, upisano ${novih}` : '') +
        (bezVlasnika ? ` (bez vlasnika: ${bezVlasnika}, neće se vidjeti)` : '')
    )
  }
}
