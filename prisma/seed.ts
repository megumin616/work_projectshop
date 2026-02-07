import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash("admin123", 10);

  const admin = await prisma.user.upsert({
    where: { username: "admin" },
    update: {},
    create: {
      username: "admin",
      password: hashedPassword,
      fullName: "Admin User",
      role: "ADMIN",
    },
  });

  const customer = await prisma.user.upsert({
    where: { username: "customer" },
    update: {},
    create: {
      username: "customer",
      password: await bcrypt.hash("customer123", 10),
      fullName: "Test Customer",
      address: "123 Test Street, Bangkok",
      phone: "0812345678",
      role: "CUSTOMER",
    },
  });

  const productCount = await prisma.product.count();
  if (productCount === 0) {
    await prisma.product.createMany({
      data: [
        {
          name: "Sample Product 1",
          description: "This is a sample product for testing",
          price: 299.99,
          imageUrl: "https://placehold.co/400x300/3b82f6/ffffff?text=Product+1",
          stock: 100,
        },
        {
          name: "Sample Product 2",
          description: "Another sample product",
          price: 499.99,
          imageUrl: "https://placehold.co/400x300/2563eb/ffffff?text=Product+2",
          stock: 50,
        },
      ],
    });
  }

  console.log("Seed completed:", { admin, customer });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
