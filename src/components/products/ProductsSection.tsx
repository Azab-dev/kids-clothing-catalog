"use client";

import { products } from "@/data/products";
import ProductCard from "./ProductCard";

type ProductsSectionProps = {
  selectedCategory: string;
};

export default function ProductsSection({
  selectedCategory,
}: ProductsSectionProps) {
  const filteredProducts = products
    .filter(
      (product) =>
        selectedCategory === "all" ||
        product.category === selectedCategory
    )
    .sort((a, b) => a.code - b.code);

  const boysProducts = filteredProducts.filter(
    (product) => product.category === "boys"
  );

  const girlsProducts = filteredProducts.filter(
    (product) => product.category === "girls"
  );

  const gridClass =
    "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <section id="products" className="scroll-mt-6 px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-7xl">
        {boysProducts.length > 0 && (
          <div className="mb-12">
            <h2 className="mb-7 text-center text-3xl font-black text-blue-950">
              ملابس الأولاد 👦
            </h2>

            <div className={gridClass}>
              {boysProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}

        {girlsProducts.length > 0 && (
          <div>
            <h2 className="mb-7 text-center text-3xl font-black text-blue-950">
              ملابس البنات 👧
            </h2>

            <div className={gridClass}>
              {girlsProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}

        {filteredProducts.length === 0 && (
          <div className="rounded-3xl bg-pink-50 py-12 text-center">
            <p className="text-lg font-bold text-gray-500">
              لا توجد منتجات في هذا القسم حاليًا ❤️
            </p>
          </div>
        )}
      </div>
    </section>
  );
}