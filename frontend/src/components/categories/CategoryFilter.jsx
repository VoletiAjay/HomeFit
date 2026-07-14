function CategoryFilter() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-6 flex gap-4 flex-wrap">

      <button className="bg-blue-600 text-white px-5 py-2 rounded-lg">
        All
      </button>

      <button className="border px-5 py-2 rounded-lg">
        Popular
      </button>

      <button className="border px-5 py-2 rounded-lg">
        New
      </button>

      <button className="border px-5 py-2 rounded-lg">
        Recommended
      </button>

    </div>
  );
}

export default CategoryFilter;