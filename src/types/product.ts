export type ProductSizeImage = {
  size: number;
  image: string;
};

export type ProductSizeGroup = {
  name: string;
  sizes: number[];
  images: ProductSizeImage[];
  price?: number;
};

export type Product = {
  id: number;
  code: number;
  name: string;
  // description: string;
  category: "boys" | "girls";
  price: number | null;
  sizeGroups: ProductSizeGroup[];
};