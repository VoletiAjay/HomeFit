import { Star, Clock, BadgeCheck } from "lucide-react";

function ServiceCard({ service }) {
  return (
    <div className="bg-white rounded-3xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden">

      <div className="bg-gradient-to-br from-blue-100 to-cyan-100 h-44 flex items-center justify-center text-7xl">

        {service.image}

      </div>

      <div className="p-6">

        <div className="flex justify-between items-center">

          <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">

            {service.category}

          </span>

          {service.popular && (

            <BadgeCheck
              size={20}
              className="text-green-600"
            />

          )}

        </div>

        <h3 className="text-2xl font-bold mt-5">

          {service.title}

        </h3>

        <div className="flex items-center justify-between mt-5">

          <div className="flex items-center gap-1">

            <Star
              size={18}
              className="fill-yellow-400 text-yellow-400"
            />

            <span className="font-semibold">

              {service.rating}

            </span>

          </div>

          <div className="flex items-center gap-1 text-gray-500">

            <Clock size={18} />

            {service.duration}

          </div>

        </div>

        <div className="flex items-center justify-between mt-8">

          <p className="text-xl font-bold text-blue-600">

            {service.price}

          </p>

          <button className="bg-blue-600 hover:bg-blue-700 transition text-white px-5 py-2 rounded-xl">

            Book

          </button>

        </div>

      </div>

    </div>
  );
}

export default ServiceCard;