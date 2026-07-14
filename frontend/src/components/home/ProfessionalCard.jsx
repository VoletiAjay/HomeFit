import { Star, BadgeCheck, Briefcase } from "lucide-react";

function ProfessionalCard({ professional }) {
  return (
    <div className="bg-white rounded-3xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden">

      <div className="bg-gradient-to-r from-blue-500 to-cyan-500 h-24"></div>

      <div className="px-6 pb-6">

        <div className="-mt-10">

          <div className="w-20 h-20 rounded-full bg-white shadow flex items-center justify-center text-4xl mx-auto">
            {professional.image}
          </div>

        </div>

        <div className="text-center mt-4">

          <h3 className="text-xl font-bold">
            {professional.name}
          </h3>

          <p className="text-gray-500 mt-1">
            {professional.role}
          </p>

        </div>

        <div className="flex justify-center items-center gap-2 mt-4">

          <Star
            size={18}
            className="fill-yellow-400 text-yellow-400"
          />

          <span className="font-semibold">
            {professional.rating}
          </span>

        </div>

        <div className="flex items-center justify-center gap-2 mt-3 text-gray-600">

          <Briefcase size={18} />

          {professional.experience}

        </div>

        <div className="flex items-center justify-center gap-2 mt-3 text-green-600">

          <BadgeCheck size={18} />

          Verified Professional

        </div>

        <button className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl transition">

          Book Now

        </button>

      </div>

    </div>
  );
}

export default ProfessionalCard;