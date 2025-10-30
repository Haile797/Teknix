import { PrismaClient } from "../prisma/generated/client/index.js"
import bcrypt from "bcrypt"

const prisma = new PrismaClient()

async function main() {
  console.log("🌱 Seeding...")

  const hashed = await bcrypt.hash("123456", 10)

  await prisma.user.create({
    data: {
      name: "Test User",
      email: "test@example.com",
      password: hashed,
      role: "ADMIN",
    },
  })

  console.log("✅ Done")
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
