import { Heart, Shirt } from "lucide-react";

export default function Header() {
  return (
    <header className="w-full px-4 py-6 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center text-center">
        
        {/* Logo */}
        <div className="relative mb-2 flex items-center justify-center">
          <div className="rounded-2xl bg-pink-100 p-3 text-pink-500 shadow-sm">
            <Shirt size={38} strokeWidth={2.2} />
          </div>
        </div>

        {/* Store Name */}
        <h1 className="text-3xl font-black tracking-tight text-blue-900 sm:text-5xl">
          ملابس الأطفال
        </h1>

        {/* Subtitle */}
        <div className="mt-2 flex items-center gap-2 text-base font-bold text-gray-600 sm:text-lg">
          أجمل ملابس .. لكل الأعمار
          <Heart size={18} className="fill-red-500 text-red-500" />
        </div>

      </div>
    </header>
  );
}