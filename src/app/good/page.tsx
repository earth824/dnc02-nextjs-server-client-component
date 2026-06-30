import SearchProduct from '@/components/SearchProduct';
import prisma from '@/lib/prisma';

export async function fetchProduct(searchTerm?: string) {
  return prisma.product.findMany({
    where: {
      name: {
        contains: searchTerm,
        mode: 'insensitive'
      }
    }
  });
}

export default async function GoodPage(props: PageProps<'/good'>) {
  const { q } = await props.searchParams;

  const searchTerm = Array.isArray(q) ? q[0] : q;

  const products = await fetchProduct(searchTerm);
  return (
    <div className="text-center">
      <div className="mb-12">
        <SearchProduct />
      </div>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name}: {p.price.toFixed(2)}
          </li>
        ))}
      </ul>
    </div>
  );
}
