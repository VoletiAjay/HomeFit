import services from "../../assets/data/services";
import ServiceCard from "./ServiceCard";

function FeaturedServices() {
  return (
    <section className="py-20 bg-gray-50">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <h2 className="text-4xl font-bold">
            Popular Home Services
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Choose from our most booked services delivered by verified
            professionals.
          </p>

        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">

          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
            />
          ))}

        </div>

      </div>

    </section>
  );
}

export default FeaturedServices;