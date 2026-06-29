import prisma from '@/lib/prisma';

export default async function ProductPage() {
  const products = await prisma.product.findMany();
  console.log(products);
  return <div>ProductPage</div>;
}
