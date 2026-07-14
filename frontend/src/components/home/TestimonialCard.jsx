import { Star } from "lucide-react";

function TestimonialCard({ testimonial }) {
  return (
    <div className="bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition duration-300">

      <div className="flex gap-1 text-yellow-400">

        {[...Array(5)].map((_, index) => (
          <Star
            key={index}
            size={18}
            className="fill-yellow-400"
          />
        ))}

      </div>

      <p className="mt-6 text-gray-600 leading-7 italic">
        "{testimonial.review}"
      </p>

      <div className="flex items-center gap-4 mt-8">

        <div className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold">

          {testimonial.avatar}

        </div>

        <div>

          <h4 className="font-bold">
            {testimonial.name}
          </h4>

          <p className="text-gray-500 text-sm">
            {testimonial.service}
          </p>

        </div>

      </div>

    </div>
  );
}

export default TestimonialCard;