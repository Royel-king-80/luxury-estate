import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaGithub,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-white mt-20">
      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid md:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold text-yellow-400 mb-4">
              LuxeNest
            </h2>

            <p className="text-gray-400 leading-7">
              Discover premium luxury estates and modern living
              spaces. Find your dream property with confidence
              and elegance.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-yellow-400">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li>
                <Link
                  to="/"
                  className="hover:text-yellow-400 transition"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/update-profile"
                  className="hover:text-yellow-400 transition"
                >
                  Update Profile
                </Link>
              </li>

              <li>
                <Link
                  to="/login"
                  className="hover:text-yellow-400 transition"
                >
                  Login
                </Link>
              </li>

              <li>
                <Link
                  to="/register"
                  className="hover:text-yellow-400 transition"
                >
                  Register
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-yellow-400">
              Contact
            </h3>

            <div className="space-y-3 text-gray-400">

              <p className="flex items-center gap-3">
                <FaEnvelope />
                support@luxenest.com
              </p>

              <p className="flex items-center gap-3">
                <FaPhoneAlt />
                +880 1234-567890
              </p>

              <p className="flex items-center gap-3">
                <FaMapMarkerAlt />
                Gulshan, Dhaka, Bangladesh
              </p>

            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-yellow-400">
              Newsletter
            </h3>

            <p className="text-gray-400 mb-4">
              Subscribe to receive luxury property updates.
            </p>

            <input
              type="email"
              placeholder="Your Email"
              className="input input-bordered w-full text-black"
            />

            <button className="btn btn-warning w-full mt-3">
              Subscribe
            </button>
          </div>

        </div>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 mt-12 text-2xl">

          <a
            href="#"
            className="hover:text-yellow-400 transition duration-300"
          >
            <FaFacebookF />
          </a>

          <a
            href="#"
            className="hover:text-yellow-400 transition duration-300"
          >
            <FaGithub />
          </a>

          <a
            href="#"
            className="hover:text-yellow-400 transition duration-300"
          >
            <FaLinkedinIn />
          </a>

        </div>

        {/* Bottom */}
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400">

          <p>
            © 2026 LuxeNest. All Rights Reserved.
          </p>

          <p className="mt-2 text-sm">
            Built with React, Firebase & Tailwind CSS.
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
