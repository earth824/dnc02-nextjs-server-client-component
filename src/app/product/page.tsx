import BestSeller from '@/components/BestSeller';
import ProductList from '@/components/ProductList';
import prisma from '@/lib/prisma';
import { Suspense } from 'react';

export async function delay(s: number = 5) {
  return new Promise((resolve) =>
    setTimeout(() => {
      resolve(null);
    }, s * 1000)
  );
}

export async function fetchProduct() {
  await delay(2); // 5
  return prisma.product.findMany();
}

export async function fetchBestSeller() {
  await delay(8);
  return { name: 'Best', price: 90 };
}

export default async function ProductPage() {
  return (
    <div>
      <Suspense
        fallback={
          <p className="h-10 w-40 bg-gray-400 animate-spin">Load u na ja</p>
        }
      >
        <ProductList />
      </Suspense>
      <Suspense
        fallback={
          <p className="h-10 w-40 bg-gray-400 animate-pulse">Load u na ja</p>
        }
      >
        <BestSeller />
      </Suspense>
    </div>
  );
}

// export default async function ProductPage() {
//   // const products = await fetchProduct();
//   // const bestSeller = await fetchBestSeller();
//   // console.log(products);

//   // const [products, bestSeller] = await Promise.all([
//   //   fetchProduct(),
//   //   fetchBestSeller()
//   // ]);

//   return (
//     <div>
//       {products.map((product) => (
//         <p key={product.id}>
//           {product.name}: {product.price.toFixed(2)} Baht
//         </p>
//       ))}
//       {/*  */}
//       <p>Best Seller:</p>
//       <p>
//         {bestSeller.name}: {bestSeller.price}
//       </p>
//     </div>
//   );
// }
