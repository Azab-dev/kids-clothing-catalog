"use client";

import { useState } from "react";
import Image from "next/image";
import type { Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const [selectedGroupIndex, setSelectedGroupIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(
    product.sizeGroups[0].sizes[0]
  );

  const selectedGroup = product.sizeGroups[selectedGroupIndex];

  const selectedImage = selectedGroup.images.find(
    (item) => item.size === selectedSize
  );

  const currentPrice = selectedGroup.price ?? product.price;

  function changeGroup(index: number) {
    setSelectedGroupIndex(index);
    setSelectedSize(product.sizeGroups[index].sizes[0]);
  }

  return (
    <article className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:shadow-lg">
      {/* صورة المنتج */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-gray-50">
        {selectedImage && (
          <Image
            src={selectedImage.image}
            alt={`${product.name} - كود ${product.code} - مقاس ${selectedSize}`}
            fill
            className="object-contain p-3"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        )}
      </div>

      <div className="p-5">
        {/* اسم المنتج ورقم الموديل */}
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-xl font-black text-blue-950">
            {product.name}
          </h3>

          <span className="shrink-0 rounded-xl bg-pink-500 px-3 py-2 text-sm font-black text-white">
            موديل {product.code}
          </span>
        </div>

        {/* <p className="mt-2 text-sm font-semibold text-gray-500">
          {product.description}
        </p> */}

        {/* السعر */}
        <div className="mt-5 rounded-2xl border border-pink-100 bg-pink-50 p-4">
          <div className="flex items-center justify-between">
            <span className="font-bold text-gray-600">
              السعر
            </span>

            <span className="text-xl font-black text-pink-600">
              {currentPrice !== null
                ? `${currentPrice} جنيه`
                : "سيتم تحديد السعر"}
            </span>
          </div>
        </div>

        {/* مجموعات المقاسات */}
        {product.sizeGroups.length > 1 && (
          <div className="mt-5">
            <h4 className="mb-3 text-sm font-black text-blue-950">
              اختر نوع المقاس
            </h4>

            <div className="grid grid-cols-2 gap-2">
              {product.sizeGroups.map((group, index) => (
                <button
                  key={group.name}
                  onClick={() => changeGroup(index)}
                  className={`rounded-xl border-2 px-2 py-3 text-sm font-bold transition ${
                    selectedGroupIndex === index
                      ? "border-pink-500 bg-pink-50 text-pink-600"
                      : "border-gray-100 text-gray-600 hover:border-pink-200"
                  }`}
                >
                  {group.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* المقاسات */}
        <div className="mt-5">
          <h4 className="mb-3 text-sm font-black text-blue-950">
            المقاسات المتاحة
          </h4>

          <div className="flex flex-wrap gap-2">
            {selectedGroup.sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`flex h-11 min-w-11 items-center justify-center rounded-xl border-2 px-3 text-sm font-black transition ${
                  selectedSize === size
                    ? "border-pink-500 bg-pink-500 text-white"
                    : "border-gray-200 bg-white text-gray-700 hover:border-pink-300"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-4 text-center text-xs font-bold text-gray-400">
          المقاس المختار: {selectedSize}
        </p>
      </div>
    </article>
  );
}