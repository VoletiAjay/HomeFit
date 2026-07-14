import { Link } from "react-router-dom";
import Location from "./Location";
import UserActions from "./UserActions";

function TopHeader() {
  return (
    <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

      <Link to="/">

        <h1 className="text-3xl font-bold text-blue-600">
          HomeFit
        </h1>

      </Link>

      <Location />

      <UserActions />

    </div>
  );
}

export default TopHeader;