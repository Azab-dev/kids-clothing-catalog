type CategoryCardProps = {
  name: string;
  emoji: string;
  color: string;
  description: string;
  onClick: () => void;
};

export default function CategoryCard({
  name,
  emoji,
  color,
  description,
  onClick,
}: CategoryCardProps) {
  return (
    <button
      onClick={onClick}
      className={`${color} group w-full flex min-h-[150px] flex-col items-center justify-center rounded-3xl border-2 border-white p-4 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md sm:min-h-[180px]`}
    >
      <span className="text-5xl transition-transform duration-300 group-hover:scale-110 sm:text-6xl">
        {emoji}
      </span>

      <h3 className="mt-3 text-xl font-black text-blue-950 sm:text-2xl">
        {name}
      </h3>

      <p className="mt-1 text-xs font-semibold text-gray-600 sm:text-sm">
        {description}
      </p>
    </button>
  );
}