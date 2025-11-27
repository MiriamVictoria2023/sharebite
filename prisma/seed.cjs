// prisma/seed.cjs
const bcrypt = require("bcryptjs");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const email = "admin@sharebite.com";
  const existing = await prisma.user.findUnique({ where: { email }});
  if (existing) {
    console.log("Admin already exists");
    return;
  }
  const passwordHash = await bcrypt.hash("Admin123!", 10);
  await prisma.user.create({
    data: {
      name: "Sharebite Admin",
      email,
      passwordHash,
      role: "admin",
      emailVerified: true,
    },
  });
  console.log("Seed complete — admin created");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
