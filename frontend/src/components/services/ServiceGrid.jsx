import services from "../../assets/data/services";
import ServiceCard from "./ServiceCard";

function ServiceGrid() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-12">

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

        {services.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
          />
        ))}

      </div>

    </section>
  );
}

export default ServiceGrid;