import { CalendarDays } from "lucide-react";

function TrackerCard({ title, value, color }) {
  return (
    <div className="bg-white rounded-xl shadow p-6">

      <div className="flex justify-between items-center">

        <div>
          <p className="text-gray-500">
            {title}
          </p>

          <h2 className={`text-3xl font-bold mt-2 ${color}`}>
            {value}
          </h2>
        </div>

        <CalendarDays size={38} className="text-blue-600" />

      </div>

    </div>
  );
}

export default TrackerCard;