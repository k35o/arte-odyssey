export type Product = { id: number; name: string; inStock: boolean };

export const PRODUCTS: readonly Product[] = [
  { id: 1, name: 'desk lamp', inStock: true },
  { id: 2, name: 'floor lamp', inStock: false },
  { id: 3, name: 'chair', inStock: true },
];
