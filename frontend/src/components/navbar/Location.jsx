import { FaMapMarkerAlt, FaChevronDown } from "react-icons/fa";

function Location() {
  return (
    <div className="hidden md:flex items-center gap-3 cursor-pointer">

      <FaMapMarkerAlt className="text-red-500 text-xl" />

      <div>

        <p className="text-xs text-gray-500">
          Current Location
        </p>

        <div className="flex items-center gap-2">

          <span className="font-semibold">
            MVP Colony, Visakhapatnam
          </span>

          <FaChevronDown className="text-xs" />

        </div>

      </div>

    </div>
  );
}

export default Location;