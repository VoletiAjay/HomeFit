import SearchBar from "../components/services/SearchBar";
import FilterBar from "../components/services/FilterBar";
import ServiceGrid from "../components/services/ServiceGrid";
function Services(){

  return(

    <main className="bg-gray-50 min-h-screen">

      <section className="bg-blue-600 text-white py-20">

        <div className="max-w-7xl mx-auto px-6">

          <h1 className="text-5xl font-bold">
            Our Services
          </h1>

          <p className="mt-4">
            Book trusted professionals near you.
          </p>

          <div className="mt-10">

            <SearchBar/>

          </div>

        </div>

      </section>

      <FilterBar/>

      <ServiceGrid/>

    </main>

  );

}

export default Services;