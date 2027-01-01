import mysql from 'mysql2/promise'
import { SHEMA } from './shema'

// Jedan pool po procesu (global preživljava hot reload u razvoju).
const kes = (global.planerBaza ??= { pool: null, spremna: null })

function napraviPool() {
  if (!process.env.DATABASE_URL) {
    throw new Error('Nedostaje DATABASE_URL (vidi .env.example)')
  }
  return mysql.createPool({
    uri: process.env.DATABASE_URL,
    connectionLimit: 5,
    connectTimeout: 5000,
    charset: 'utf8mb4_unicode_ci',
    timezone: 'Z',
    decimalNumbers: true,
  })
}

async function napraviTabele(pool) {
  for (const sql of SHEMA) await pool.query(sql)
}

// Parametri idu odvojeno od SQL-a (prepared statements).
export async function upit(sql, parametri = []) {
  kes.pool ??= napraviPool()
  kes.spremna ??= napraviTabele(kes.pool).catch((error) => {
    // neuspjeli pokušaj se ne kešira
    kes.spremna = null
    throw error
  })
  await kes.spremna
  const [rezultat] = await kes.pool.execute(sql, parametri)
  return rezultat
}
