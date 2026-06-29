import { fetchProduct } from '@/app/product/page';

export default async function ProductList() {
  const products = await fetchProduct();
  return (
    <div>
      {products.map((product) => (
        <p key={product.id}>
          {product.name}: {product.price.toFixed(2)} Baht
        </p>
      ))}
    </div>
  );
}
