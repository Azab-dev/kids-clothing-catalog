"use client";

import { useState } from "react";

import Header from "@/components/layout/Header";
import HeroBanner from "@/components/layout/HeroBanner";
import CategoriesGrid from "@/components/categories/CategoriesGrid";
import ProductsSection from "@/components/products/ProductsSection";
import ContactSection from "@/components/layout/ContactSection";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  return (
    <main className="min-h-screen overflow-hidden">

      {/* Header */}
      <Header />

      {/* Hero Banner */}
      <div className="mt-2">
        <HeroBanner />
      </div>

      {/* Categories */}
      <CategoriesGrid
        selectedCategory={selectedCategory}
        onSelectCategory={(categoryId) => {
          setSelectedCategory(categoryId);

          setTimeout(() => {
            document.getElementById("products")?.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          }, 100);
        }}
      />

      {/* Products */}
      <ProductsSection selectedCategory={selectedCategory} />

     <ContactSection />

    </main>
  );
}