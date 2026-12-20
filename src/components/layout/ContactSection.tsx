import { Phone, MessageCircle, Heart, MapPin } from "lucide-react";

const phoneNumber = "201000000000";

export default function ContactSection() {
  return (
    <footer className="mt-12 bg-gradient-to-l from-pink-100 via-purple-50 to-sky-100 px-4 py-12 sm:px-8">
      <div className="mx-auto max-w-7xl text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-pink-500 shadow-sm">
          <Heart size={35} className="fill-pink-100" />
        </div>

        <h2 className="text-3xl font-black text-blue-950 sm:text-4xl">
          يسعدنا تواصلكم ❤️
        </h2>

        <p className="mt-3 text-base font-semibold text-gray-600 sm:text-lg">
          لو عجبك أي موديل، تواصل معانا لمعرفة التفاصيل
        </p>

        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href={`https://wa.me/${phoneNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 rounded-2xl bg-green-500 px-8 py-4 text-lg font-black text-white shadow-md transition hover:bg-green-600"
          >
            <MessageCircle size={25} />
            تواصل واتساب
          </a>

          <a
            href={`tel:+${phoneNumber}`}
            className="flex items-center justify-center gap-3 rounded-2xl bg-blue-600 px-8 py-4 text-lg font-black text-white shadow-md transition hover:bg-blue-700"
          >
            <Phone size={25} />
            اتصل بنا
          </a>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 text-sm font-bold text-gray-500">
          <MapPin size={18} />
          <span>عنوان المحل هنا</span>
        </div>

        <div className="mt-10 border-t border-pink-200 pt-6">
          <p className="text-sm font-bold text-gray-500">
            جميع الحقوق محفوظة © 2026
          </p>
        </div>
      </div>
    </footer>
  );
}
