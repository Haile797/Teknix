const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");

(async () => {
  console.log("🚀 Script started...");

  const prisma = new PrismaClient();
  const email = "testuser@example.com";
  const password = "123456";

  console.log("🔑 Hashing password...");
  const hashedPassword = await bcrypt.hash(password, 10);
  console.log("✅ Password hashed:", hashedPassword);

  console.log("💾 Creating user in database...");
  const user = await prisma.user.create({
    data: {
      name: "Test User",
      email,
      password: hashedPassword,
      role: "USER",
    },
  });

  console.log("🎉 User created successfully:", { email: user.email, password });
  await prisma.$disconnect();
  console.log("🔌 Prisma disconnected. Script finished.");
})();
