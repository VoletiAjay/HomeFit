import categories from "../../assets/data/categoryData";
import CategoryCard from "../categories/CategoryCard";

function Categories() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">

      <div className="flex justify-between items-center mb-8">

        <div>

          <h2 className="text-4xl font-bold">
            Explore Categories
          </h2>

          <p className="text-gray-500 mt-2">
            Everything your home needs in one place.
          </p>

        </div>

        <button className="text-blue-600 font-semibold hover:underline">
          View All →
        </button>

      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

        {categories.map((category) => (
          <CategoryCard
            key={category.id}
            category={category}
          />
        ))}

      </div>

    </section>
  );
}

export default Categories;