import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { updateProfile } from "firebase/auth";
import { toast } from "react-toastify";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { AuthContext } from "../Provider/AuthProvider";
import useTitle from "../Hooks/useTitle";

const Register = () => {
  useTitle("LuxeNest | Register");

  const { createUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();

    const form = e.target;

    const name = form.name.value;
    const photo = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;

    setError("");

    // Password Validation
    if (password.length < 6) {
      return setError(
        "Password must be at least 6 characters."
      );
    }

    if (!/[A-Z]/.test(password)) {
      return setError(
        "Password must contain at least one uppercase letter."
      );
    }

    if (!/[a-z]/.test(password)) {
      return setError(
        "Password must contain at least one lowercase letter."
      );
    }

    try {
      const result = await createUser(email, password);

      await updateProfile(result.user, {
        displayName: name,
        photoURL: photo,
      });

      toast.success("Registration Successful");

      navigate("/");
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-base-200 flex justify-center items-center px-4">
      <div className="card w-full max-w-xl bg-base-100 shadow-2xl">
        <div className="card-body p-10">

          <h2 className="text-4xl font-bold text-center mb-8">
            Create Your Account
          </h2>

          <form onSubmit={handleRegister}>

            {/* Name */}
            <div className="mb-4">
              <label className="font-semibold block mb-2">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                className="input input-bordered w-full"
                required
              />
            </div>

            {/* Photo URL */}
            <div className="mb-4">
              <label className="font-semibold block mb-2">
                Photo URL
              </label>

              <input
                type="text"
                name="photo"
                placeholder="Enter photo URL"
                className="input input-bordered w-full"
                required
              />
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="font-semibold block mb-2">
                Email
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter email"
                className="input input-bordered w-full"
                required
              />
            </div>

            {/* Password */}
            <div className="mb-2">
              <label className="font-semibold block mb-2">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter password"
                  className="input input-bordered w-full"
                  required
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}
                </button>
              </div>
            </div>

            <p className="text-xs text-gray-500 mb-4">
              Password must contain at least 6 characters,
              one uppercase and one lowercase letter.
            </p>

            {error && (
              <p className="text-red-500 text-sm mb-4">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="btn btn-warning w-full text-lg"
            >
              Register
            </button>

          </form>

          <p className="text-center mt-6">
            Already have an account?

            <Link
              to="/login"
              className="text-warning font-bold ml-2"
            >
              Login
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Register;
