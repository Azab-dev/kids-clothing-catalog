import { Heart, Sparkles, Star } from "lucide-react";

export default function HeroBanner() {
  return (
    <section className="px-4 sm:px-8">
      <div className="relative mx-auto flex min-h-[230px] max-w-7xl items-center overflow-hidden rounded-[32px] bg-gradient-to-l from-sky-300 via-sky-200 to-blue-100 px-6 py-8 sm:min-h-[320px] sm:px-12">

        {/* Decorations */}
        <Star className="absolute left-8 top-8 h-8 w-8 fill-yellow-400 text-yellow-400" />
        <Heart className="absolute left-1/3 top-7 h-7 w-7 fill-pink-400 text-pink-400" />
        <Sparkles className="absolute bottom-8 left-8 h-8 w-8 text-white" />

        {/* Text */}
        <div className="z-10 max-w-xl">
          <span className="mb-3 inline-flex rounded-full bg-white/70 px-4 py-2 text-sm font-bold text-pink-600 shadow-sm">
            ✨ تشكيلة مميزة
          </span>

          <h2 className="text-3xl font-black leading-tight text-blue-900 sm:text-5xl">
            أزياء مميزة
            <span className="mt-2 block text-pink-600">
              لأطفالنا الأحلى ❤️
            </span>
          </h2>

          <p className="mt-4 text-base font-bold text-blue-900/80 sm:text-xl">
            أناقة .. راحة .. ألوان تفرحهم
          </p>

          <div className="mt-5 inline-block rounded-full bg-yellow-300 px-5 py-2 font-black text-blue-900 shadow-sm">
            أجمل موديلات لكل مناسبة 🌈
          </div>
        </div>

        {/* Decorative circles */}
        <div className="absolute -bottom-20 -left-12 h-48 w-48 rounded-full bg-white/25" />
        <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-white/30" />

        {/* Temporary character placeholder */}
        <div className="absolute bottom-0 left-5 hidden items-end sm:flex">
          <div className="relative flex h-44 w-44 items-center justify-center rounded-full bg-white/30 text-[110px]">
            👧
            <span className="absolute -right-5 bottom-2 text-[85px]">👦</span>
          </div>
        </div>

      </div>
    </section>
  );
}