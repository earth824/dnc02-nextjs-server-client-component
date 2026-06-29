import { fetchBestSeller } from '@/app/product/page';

export default async function BestSeller() {
  const bestSeller = await fetchBestSeller();
  return (
    <div>
      <p>Best Seller: </p>
      <p>
        {bestSeller.name}: {bestSeller.price}
      </p>
    </div>
  );
}
