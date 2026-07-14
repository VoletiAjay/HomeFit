import { Search, MapPin } from "lucide-react";
import { FaStar } from "react-icons/fa";
import heroImage from "../../assets/hero.png";
function Hero() {
  return (
    <section className="bg-gradient-to-br from-blue-600 via-sky-500 to-cyan-400 text-white">

      <div className="max-w-7xl mx-auto px-6 py-24">

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left */}

          <div>

            <span className="bg-white/20 px-4 py-2 rounded-full text-sm inline-block">
              ⭐ India's Trusted Home Service Platform
            </span>

            <h1 className="text-6xl font-extrabold leading-tight mt-8">

              Every Home Service

              <span className="block text-yellow-300">
                In One Place
              </span>

            </h1>

            <p className="mt-8 text-lg text-gray-100 leading-8">

              Book verified professionals for fitness, healthcare,
              electricians, plumbers, interior designers, tutors,
              packers & movers and many more.

            </p>

            {/* Search */}

            <div className="bg-white rounded-2xl p-2 mt-10 flex flex-col md:flex-row gap-3 shadow-2xl">

              <div className="flex items-center flex-1 px-4">

                <Search className="text-gray-400" />

                <input
                  type="text"
                  placeholder="Search any service..."
                  className="flex-1 ml-3 outline-none text-black"
                />

              </div>

              <div className="flex items-center flex-1 px-4">

                <MapPin className="text-gray-400" />

                <input
                  type="text"
                  placeholder="Your Location"
                  className="flex-1 ml-3 outline-none text-black"
                />

              </div>

              <button className="bg-blue-600 hover:bg-blue-700 transition px-8 py-4 rounded-xl font-semibold">

                Search

              </button>

            </div>

            {/* Stats */}

            <div className="flex flex-wrap gap-10 mt-12">

              <div>

                <h2 className="text-4xl font-bold">
                  25K+
                </h2>

                <p className="text-gray-100">
                  Happy Customers
                </p>

              </div>

              <div>

                <h2 className="text-4xl font-bold">
                  600+
                </h2>

                <p className="text-gray-100">
                  Professionals
                </p>

              </div>

              <div>

                <h2 className="text-4xl font-bold">
                  4.9
                </h2>

                <div className="flex gap-1 mt-1">

                  <FaStar />

                  <FaStar />

                  <FaStar />

                  <FaStar />

                  <FaStar />

                </div>

              </div>

            </div>

          </div>

          {/* Right */}

          <div className="flex justify-center">

<img
  src={heroImage}
  alt="HomeFit Hero"
  className="w-full max-w-lg drop-shadow-2xl"
/>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;