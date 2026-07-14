import categories from "../../assets/data/categoryData";
import CategoryCard from "./CategoryCard";

function CategoryGrid() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-12">

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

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

export default CategoryGrid;