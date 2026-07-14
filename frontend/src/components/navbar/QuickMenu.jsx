import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaThLarge,
  FaCalendarAlt,
  FaGift,
  FaUser,
} from "react-icons/fa";

function QuickMenu() {
  const menus = [
    {
      name: "Home",
      path: "/",
      icon: <FaHome />,
    },
    {
      name: "Categories",
      path: "/services",
      icon: <FaThLarge />,
    },
    {
      name: "Service Tracker",
      path: "/tracker",
      icon: <FaCalendarAlt />,
    },
    {
      name: "Offers",
      path: "/offers",
      icon: <FaGift />,
    },
    {
      name: "Profile",
      path: "/profile",
      icon: <FaUser />,
    },
  ];

  return (
    <div className="border-b bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <ul className="flex items-center gap-8 h-16 overflow-x-auto">

          {menus.map((menu) => (
            <NavLink
              key={menu.name}
              to={menu.path}
              className="flex items-center gap-2 text-gray-700 hover:text-blue-600 font-medium whitespace-nowrap"
            >
              {menu.icon}
              {menu.name}
            </NavLink>
          ))}

        </ul>

      </div>

    </div>
  );
}

export default QuickMenu;