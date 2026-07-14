import { FaSearch } from "react-icons/fa";

function SearchBar() {
  return (
    <div className="bg-gray-100 py-4">

      <div className="max-w-7xl mx-auto px-6">

        <div className="bg-white rounded-xl shadow flex items-center px-5 py-4">

          <FaSearch className="text-gray-500" />

          <input
            type="text"
            placeholder="Search Electrician, Doctor, Fitness Trainer..."
            className="ml-4 outline-none w-full"
          />

        </div>

      </div>

    </div>
  );
}

export default SearchBar;