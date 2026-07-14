function FilterBar() {
  return (
    <section className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-6 py-5 flex flex-wrap gap-4">

        <select className="border rounded-lg px-4 py-2">
          <option>All Categories</option>
          <option>Fitness</option>
          <option>Healthcare</option>
          <option>Home Maintenance</option>
          <option>Interior Design</option>
        </select>

        <select className="border rounded-lg px-4 py-2">
          <option>Sort By</option>
          <option>Popularity</option>
          <option>Rating</option>
          <option>Price</option>
        </select>

        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
          Apply Filters
        </button>

      </div>
    </section>
  );
}

export default FilterBar;