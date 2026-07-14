import { Star, Clock } from "lucide-react";

function ServiceCard({ service }) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">

      <div className="h-40 flex items-center justify-center text-6xl bg-gray-100">
        {service.image}
      </div>

      <div className="p-5">

        <p className="text-sm text-blue-600 font-medium">
          {service.category}
        </p>

        <h3 className="text-xl font-bold mt-2">
          {service.title}
        </h3>

        <div className="flex items-center justify-between mt-4">

          <div className="flex items-center gap-1 text-yellow-500">
            <Star size={18} fill="currentColor" />
            <span className="text-gray-700 font-medium">
              {service.rating}
            </span>
          </div>

          <div className="flex items-center gap-1 text-gray-500">
            <Clock size={18} />
            <span>{service.duration}</span>
          </div>

        </div>

        <div className="mt-5 flex items-center justify-between">

          <p className="font-bold text-lg">
            {service.price}
          </p>

          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            Book Now
          </button>

        </div>

      </div>
    </div>
  );
}

export default ServiceCard;