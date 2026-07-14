import { Link, NavLink } from "react-router-dom";
import { Menu, Search, MapPin, User } from "lucide-react";

function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">

      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo */}

        <Link
          to="/"
          className="text-3xl font-extrabold text-blue-600"
        >
          Home<span className="text-black">Fit</span>
        </Link>

        {/* Navigation */}

        <nav className="hidden lg:flex items-center gap-8 font-medium">

          <NavLink to="/">Home</NavLink>

          <NavLink to="/services">Services</NavLink>

          <NavLink to="/categories">Categories</NavLink>

          <NavLink to="/tracker">Tracker</NavLink>

          <NavLink to="/about">About</NavLink>

          <NavLink to="/contact">Contact</NavLink>

        </nav>

        {/* Right */}

        <div className="hidden lg:flex items-center gap-4">

          <button className="p-2 rounded-full hover:bg-gray-100">

            <Search size={20} />

          </button>

          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100">

            <MapPin size={18} />

            Vijayawada

          </button>

          <Link
            to="/login"
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl transition"
          >

            <User size={18} />

            Login

          </Link>

        </div>

        {/* Mobile */}

        <button className="lg:hidden">

          <Menu size={30} />

        </button>

      </div>

    </header>
  );
}

export default Navbar;