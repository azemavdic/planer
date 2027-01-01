import { hash, compare } from 'bcryptjs'

export const hashPassword = (password) => hash(password, 12)

export const verifyPassword = (password, passwordHash) =>
  compare(password, passwordHash)
