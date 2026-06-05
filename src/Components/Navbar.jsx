import { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { AuthContext } from "../Provider/AuthProvider";

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);

  const handleLogout = () => {
    logOut()
      .then(() => {})
      .catch((error) => console.log(error));
  };

  const navLinks = (
    <>
      <NavLink
        to="/"
        className={({ isActive }) =>
          isActive
            ? "text-yellow-400 font-semibold"
            : "hover:text-yellow-400 transition duration-300"
        }
      >
        Home
      </NavLink>

      <NavLink
        to="/update-profile"
        className={({ isActive }) =>
          isActive
            ? "text-yellow-400 font-semibold"
            : "hover:text-yellow-400 transition duration-300"
        }
      >
        Update Profile
      </NavLink>

      <NavLink
        to="/my-profile"
        className={({ isActive }) =>
          isActive
            ? "text-yellow-400 font-semibold"
            : "hover:text-yellow-400 transition duration-300"
        }
      >
        My Profile
      </NavLink>
    </>
  );

  return (
    <nav className="bg-black text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-20">

          {/* Logo */}
          <Link
            to="/"
            className="text-4xl font-bold text-yellow-400"
          >
            LuxeNest
          </Link>

          {/* Menu */}
          <div className="hidden md:flex items-center gap-8 text-lg">
            {navLinks}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">

            {user ? (
              <>
                {/* Profile Image */}
                <div className="relative group">

                  <img
                    src={
                      user?.photoURL ||
                      "https://i.ibb.co/4pDNDk1/avatar.png"
                    }
                    alt="profile"
                    className="w-12 h-12 rounded-full border-2 border-yellow-400 object-cover cursor-pointer"
                  />

                  <div className="absolute hidden group-hover:block bg-gray-900 text-white text-sm px-3 py-1 rounded-lg shadow-lg top-14 left-1/2 -translate-x-1/2 whitespace-nowrap z-50">
                    {user?.displayName || "User"}
                  </div>

                </div>

                <button
                  onClick={handleLogout}
                  className="bg-yellow-400 text-black px-5 py-2 rounded-lg font-semibold hover:bg-yellow-300 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="bg-yellow-400 text-black px-5 py-2 rounded-lg font-semibold hover:bg-yellow-300 transition"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="border border-yellow-400 px-5 py-2 rounded-lg hover:bg-yellow-400 hover:text-black transition"
                >
                  Register
                </Link>
              </>
            )}

          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
