import Image from "next/image";
import { Heart, Shirt } from "lucide-react";

type Brand = {
  name: string;
  // ضع مسار اللوجو هنا بعد ما ترفعه في public/logos مثل: "/logos/roudy.png"
  // اتركه null لإظهار المربع الفارغ
  logo: string | null;
};

const brands: Brand[] = [
  { name: "رودي كيدز", logo: null },
  { name: "خاطر كيدز", logo: null },
];

function BrandCard({ name, logo }: Brand) {
  return (
    <div className="flex flex-col items-center gap-3">
      {/* مربع اللوجو */}
      <div className="relative flex h-28 w-28 items-center justify-center overflow-hidden rounded-3xl border-2 border-dashed border-pink-200 bg-white shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-md sm:h-40 sm:w-40">
        {logo ? (
          <Image
            src={logo}
            alt={name}
            fill
            sizes="(max-width: 640px) 112px, 160px"
            className="rounded-3xl object-contain p-2"
          />
        ) : (
          <Shirt size={36} strokeWidth={1.8} className="text-pink-300" />
         
        )}
      </div>

      {/* اسم البراند */}
      <span className="text-lg font-extrabold text-blue-900 sm:text-2xl">
        {name}
      </span>
    </div>
  );
}

export default function Header() {
  return (
    <header className="w-full bg-linear-to-b from-pink-50 to-white px-4 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        {/* العنوان */}
        <h1 className="text-3xl font-black tracking-tight text-blue-900 sm:text-5xl">
          ملابس الأطفال
        </h1>

        {/* الوصف */}
        <div className="mt-3 flex items-center gap-2 text-base font-bold text-gray-600 sm:text-lg">
          أجمل ملابس .. لكل الأعمار
          <Heart size={18} className="fill-red-500 text-red-500" />
        </div>

        {/* فاصل */}
        <div className="my-8 h-1 w-20 rounded-full bg-pink-300 sm:my-10" />

        {/* اللوجوهات */}
        <div className="flex items-start justify-center gap-8 sm:gap-16">
          {brands.map((brand) => (
            <BrandCard key={brand.name} {...brand} />
          ))}
        </div>
      </div>
    </header>
  );
}