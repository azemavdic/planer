// Runs the Prisma CLI with the same .env files Next.js loads
// (on its own, Prisma does not read .env.local).
import { spawnSync } from 'node:child_process'
import { createRequire } from 'node:module'
import nextEnv from '@next/env'

const args = process.argv.slice(2)
const production = args[0] === 'migrate' && args[1] === 'deploy'
nextEnv.loadEnvConfig(process.cwd(), !production, { info() {}, error: console.error })

const cli = createRequire(import.meta.url).resolve('prisma/build/index.js')
const result = spawnSync(process.execPath, [cli, ...args], { stdio: 'inherit' })
process.exit(result.status ?? 1)
