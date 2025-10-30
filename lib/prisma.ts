import { PrismaClient } from "../prisma/generated/client"; // path tới folder Prisma generate thực tế

// Singleton để tránh tạo nhiều instance
declare global {
  var prisma: PrismaClient | undefined;
}

const prisma = global.prisma || new PrismaClient();
if (process.env.NODE_ENV !== "production") global.prisma = prisma;

export default prisma;
