import type { Product } from "@/types/product";
import { StdioNull } from "node:child_process";

export const products: Product[] = [
  // ==================== BOYS ====================
  {
    id: 1,
    code: 1010,
    name: "طقم أولادي",
    // description: "موديل أولادي",
    category: "boys",
    price: 670,
    sizeGroups: [
      {
        name: "المقاسات المتاحة",
        sizes: [4, 6, 8],
        images: [
          { size: 4, image: "/images/products/boys/1010-4.jpeg" },
          { size: 6, image: "/images/products/boys/1010-6.jpeg" },
          { size: 8, image: "/images/products/boys/1010-8.jpeg" },
        ],
      },
    ],
  },
  {
    id: 2,
    code: 1040,
    name: "طقم أولادي",
    // description: "موديل متوفر بتصميمين مختلفين للبنطال",
    category: "boys",
    price: null,
    sizeGroups: [
      {
        name: "Small - صغير",
        price: 700,
        sizes: [2, 4, 6],
        images: [
          { size: 2, image: "/images/products/boys/1040-2.jpeg" },
          { size: 4, image: "/images/products/boys/1040-4.jpeg" },
          { size: 6, image: "/images/products/boys/1040-6.jpeg" },
        ],
      },
      {
        name: "Big - كبير",
        price: 730,
        sizes: [8, 10, 12],
        images: [
          { size: 8, image: "/images/products/boys/1040-8.jpeg" },
          { size: 10, image: "/images/products/boys/1040-10.jpeg" },
          { size: 12, image: "/images/products/boys/1040-12.jpeg" },
        ],
      },
    ],
  },
  {
    id: 3,
    code: 1050,
    name: "طقم أولادي",
    // description: "موديل أولادي",
    category: "boys",
    price: 800,
    sizeGroups: [
      {
        name: "المقاسات المتاحة",
        sizes: [8, 10, 12],
        images: [
          { size: 8, image: "/images/products/boys/1050-8.jpeg" },
          { size: 10, image: "/images/products/boys/1050-10.jpeg" },
          { size: 12, image: "/images/products/boys/1050-12.jpeg" },
        ],
      },
    ],
  },
  {
    id: 10,
    code: 1100,
    name: "طقم أولادي",
    // description: "موديل أولادي",
    category: "boys",
    price: 600,
    sizeGroups: [
      {
        name: "المقاسات المتاحة",
        sizes: [ 4, 6, 8, 10],
        images: [
          { size: 4, image: "/images/products/boys/1100-4.jpeg" },
          { size: 6, image: "/images/products/boys/1100-6.jpeg" },
          { size: 8, image: "/images/products/boys/1100-8.jpeg" },
          { size: 10, image: "/images/products/boys/1100-10.jpeg" },
        ],
      },
    ],
  },

  // ==================== GIRLS ====================
  {
    id: 4,
    code: 1020,
    name: "طقم بناتي",
    // description: "موديل بناتي",
    category: "girls",
    price: 625,
    sizeGroups: [
      {
        name: "المقاسات المتاحة",
        sizes: [2, 4, 6],
        images: [
          { size: 2, image: "/images/products/girls/1020-2.jpeg" },
          { size: 4, image: "/images/products/girls/1020-4.jpeg" },
          { size: 6, image: "/images/products/girls/1020-6.jpeg" },
        ],
      },
    ],
  },
  {
    id: 5,
    code: 1060,
    name: 'بلطو بدرس',
    // description: "موديل بناتي",
    category: "girls",
    price: 800,
    sizeGroups: [
      {
        name: "المقاسات المتاحة",
        sizes: [6, 8, 10],
        images: [
          { size: 6, image: "/images/products/girls/1060-6.jpeg" },
          { size: 8, image: "/images/products/girls/1060-8.jpeg" },
          { size: 10, image: "/images/products/girls/1060-10.jpeg" },
        ],
      },
    ],
  },
  {
    id: 6,
    code: 1070,
    name: "بدلة  بناتي",
    // description: "موديل بناتي",
    category: "girls",
    price: 720,
    sizeGroups: [
      {
        name: "المقاسات المتاحة",
        sizes: [2, 4, 6],
        images: [
          { size: 2, image: "/images/products/girls/1070-2.jpeg" },
          { size: 4, image: "/images/products/girls/1070-4.jpeg" },
          { size: 6, image: "/images/products/girls/1070-6.jpeg" },
        ],
      },
    ],
  },
  {
    id: 7,
    code: 1080,
    name: "بلطو بناتي جكار",
    // description: "موديل بناتي",
    category: "girls",
    price: 800,
    sizeGroups: [
      {
        name: "المقاسات المتاحة",
        sizes: [8, 10, 12],
        images: [
          
          { size: 8, image: "/images/products/girls/1080-8.jpeg" },
          { size: 10, image: "/images/products/girls/1080-10.jpeg" },
          { size: 12, image: "/images/products/girls/1080-6.jpeg" },
        ],
      },
    ],
  },
  {
    id: 8,
    code: 1090,
    name: "تايير سلوبتة",
    // description: "موديل بناتي",
    category: "girls",
    price: 650,
    sizeGroups: [
      {
        name: "المقاسات المتاحة",
        sizes: [2, 4, 6],
        images: [
          { size: 2, image: "/images/products/girls/1090-2.jpeg" },
          { size: 4, image: "/images/products/girls/1090-4.jpeg" },
          { size: 6, image: "/images/products/girls/1090-6.jpeg" },
         
        ],
      },
    ],
  },
  {
    id: 9,
    code: 1110,
    name: "بدلة بناتي",
    // description: "موديل بناتي",
    category: "girls",
    price: 720,
    sizeGroups: [
      {
        name: "المقاسات المتاحة",
        sizes: [2, 4, 6],
        images: [
          { size: 2, image: "/images/products/girls/1110-2.jpeg" },
          { size: 4, image: "/images/products/girls/1110-4.jpeg" },
          { size: 6, image: "/images/products/girls/11106.jpeg" },
        ],
      },
    ],
  },
  {
    id: 10,
    code: 1120,
    name:  "بدلة بناتي بي بي",
    // description: "موديل بناتي",
    category: "girls",
    price: 600,
    sizeGroups: [
      {
        name: "المقاسات المتاحة",
        sizes: [1,2, 4],
        images: [
          { size: 1, image: "/images/products/girls/1120-1.jpeg" },
          { size: 2, image: "/images/products/girls/1120-2.jpeg" },
          { size: 4, image: "/images/products/girls/1120-4.jpeg" },
        ],
      },
    ],
  },
];