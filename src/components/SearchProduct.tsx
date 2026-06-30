'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { ChangeEventHandler } from 'react';

export default function SearchProduct() {
  const pathname = usePathname();

  const router = useRouter();
  const searchParams = useSearchParams();

  const search = new URLSearchParams(searchParams);

  const handleChangeSearchTerm: ChangeEventHandler<
    HTMLInputElement,
    HTMLInputElement
  > = (e) => {
    search.set('q', e.target.value);
    router.push(`${pathname}?${search}`);
  };

  const handleChangeMaxPrice: ChangeEventHandler<
    HTMLInputElement,
    HTMLInputElement
  > = (e) => {
    if (e.target.value.trim()) {
      search.set('m', e.target.value.trim());
    } else {
      search.delete('m');
    }
    router.push(`${pathname}?${search}`);
  };

  return (
    <>
      <input
        type="text"
        placeholder="Search ..."
        onChange={handleChangeSearchTerm}
      />
      <input
        type="text"
        placeholder="Max price ..."
        onChange={handleChangeMaxPrice}
      />
    </>
  );
}
