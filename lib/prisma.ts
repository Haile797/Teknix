import { PrismaClient } from '@prisma/client'

// Singleton để tránh tạo nhiều instance trong serverless
declare global {
  // Dùng typeof PrismaClient để TypeScript hiểu đây là type của instance
  var prisma: PrismaClient | undefined
}

const prisma = global.prisma || new PrismaClient()

if (process.env.NODE_ENV !== 'production') global.prisma = prisma

export default prisma
