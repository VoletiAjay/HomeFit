import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-slate-900 text-gray-300 mt-20">

      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">

        <div>

          <h2 className="text-3xl font-bold text-white">
            HomeFit
          </h2>

          <p className="mt-5 leading-7">

            India's smart platform for trusted home services.

          </p>

        </div>

        <div>

          <h3 className="text-white font-semibold mb-4">

            Company

          </h3>

          <ul className="space-y-3">

            <li><Link to="/about">About</Link></li>

            <li><Link to="/contact">Contact</Link></li>

            <li>Careers</li>

            <li>Privacy Policy</li>

          </ul>

        </div>

        <div>

          <h3 className="text-white font-semibold mb-4">

            Services

          </h3>

          <ul className="space-y-3">

            <li>Electrician</li>

            <li>Doctor</li>

            <li>Fitness</li>

            <li>Interior Design</li>

          </ul>

        </div>

        <div>

          <h3 className="text-white font-semibold mb-4">

            Support

          </h3>

          <p>Email: support@homefit.com</p>

          <p className="mt-3">+91 9876543210</p>

        </div>

      </div>

      <div className="border-t border-slate-700 py-6 text-center">

        © 2026 HomeFit. All Rights Reserved.

      </div>

    </footer>
  );
}

export default Footer;