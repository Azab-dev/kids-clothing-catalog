"use client";

import CategoryCard from "./CategoryCard";
import { categories } from "@/data/categories";

type CategoriesGridProps = {
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
};

export default function CategoriesGrid({
  selectedCategory,
  onSelectCategory,
}: CategoriesGridProps) {
  const allCategory = {
    id: "all",
    name: "كل المنتجات",
    emoji: "🛍️",
    color: "bg-amber-100",
    description: "شوف كل الموديلات",
  };

  return (
    <section className="px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-black text-blue-950 sm:text-4xl">
            اختار القسم اللي بتحبه ❤️
          </h2>

          <p className="mt-2 text-sm font-semibold text-gray-500 sm:text-base">
            كل موديلاتنا في مكان واحد
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6">
          {/* All Products */}
          <div
            className={`rounded-3xl transition ${
              selectedCategory === "all"
                ? "scale-[1.02] ring-4 ring-pink-400 ring-offset-2"
                : ""
            }`}
          >
            <CategoryCard
              name="كل المنتجات"
              emoji="🛍️"
              color="bg-amber-100"
              description="شوف كل الموديلات"
              onClick={() => onSelectCategory("all")}
            />
          </div>

          {/* Categories */}
          {categories.map((category) => {
            const isSelected = selectedCategory === category.id;

            return (
              <div
                key={category.id}
                className={`rounded-3xl transition ${
                  isSelected
                    ? "scale-[1.02] ring-4 ring-pink-400 ring-offset-2"
                    : ""
                }`}
              >
                <CategoryCard
                  {...category}
                  onClick={() => onSelectCategory(category.id)}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
