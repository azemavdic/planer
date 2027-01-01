import { PrismaClient } from '@prisma/client'

// One client per process (the global survives hot reload in development).
export const prisma = (global.planerPrisma ??= new PrismaClient())
