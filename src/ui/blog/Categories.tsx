const categories = [
  "همه مقالات",
  "فروش آنلاین",
  "هوش مصنوعی",
  "تجربه کاربری",
  "امنیت",
  "موبایل",
  "تحلیل داده",
  "آموزش",
  "مقایسه",
  "سئو",
];

interface CategoriesPropType {
  handleCategoryFilter: (category: string) => void;
  selectedCategory: string;
}
export default function Categories({
  handleCategoryFilter,
  selectedCategory,
}: CategoriesPropType) {
  return (
    <div className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-4 py-4">
        <div className="flex overflow-x-auto space-x-4 pb-2 scrollbar-hide">
          {categories.map((category, index) => (
            <button
              key={index}
              onClick={() => handleCategoryFilter(category)}
              className={`cursor-pointer px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                selectedCategory === category
                  ? "bg-accent text-white shadow-md"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
