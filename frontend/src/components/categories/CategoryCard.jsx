function CategoryCard({ category }) {
  const Icon = category.icon;

  return (
    <div className="bg-white rounded-2xl shadow hover:shadow-xl transition duration-300 p-6 text-center cursor-pointer">

      <div
        className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center ${category.color}`}
      >
        <Icon size={32} />
      </div>

      <h3 className="text-xl font-bold mt-5">
        {category.title}
      </h3>

      <p className="text-gray-500 mt-2">
        {category.description}
      </p>

      <p className="mt-4 text-sm text-blue-600 font-semibold">
        {category.services} Services
      </p>

    </div>
  );
}

export default CategoryCard;