import { PrismaClient } from '@/generated/prisma/client';
import { ProductCreateInput } from '@/generated/prisma/models';
import { PrismaPg } from '@prisma/adapter-pg';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const data: ProductCreateInput[] = [
  { name: 'Coke', price: 29 },
  { name: 'Fanta', price: 40 },
  { name: 'Mirinda', price: 35 }
];

async function main() {
  await prisma.product.deleteMany();
  await prisma.product.createMany({ data });
}

main();
