import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { AuthContext } from "../Provider/AuthProvider";

const Login = () => {
  const {
    signIn,
    googleSignIn,
    githubSignIn,
  } = useContext(AuthContext);

  const navigate = useNavigate();

  const [error, setError] = useState("");

  // Email Password Login
  const handleLogin = (e) => {
    e.preventDefault();

    const form = e.target;

    const email = form.email.value;
    const password = form.password.value;

    setError("");

    signIn(email, password)
      .then(() => {
        toast.success("Login Successful");
        navigate("/");
      })
      .catch((error) => {
        setError(error.message);
        toast.error(error.message);
      });
  };

  // Google Login
  const handleGoogleLogin = () => {
    googleSignIn()
      .then(() => {
        toast.success("Google Login Successful");
        navigate("/");
      })
      .catch((error) => {
        setError(error.message);
        toast.error(error.message);
      });
  };

  // GitHub Login
  const handleGithubLogin = () => {
    githubSignIn()
      .then(() => {
        toast.success("GitHub Login Successful");
        navigate("/");
      })
      .catch((error) => {
        setError(error.message);
        toast.error(error.message);
      });
  };

  return (
    <div className="min-h-screen bg-base-200 flex justify-center items-center px-4">
      <div className="card w-full max-w-lg bg-base-100 shadow-2xl">

        <div className="card-body p-10">

          <h2 className="text-4xl font-bold text-center mb-8">
            Welcome Back
          </h2>

          <form onSubmit={handleLogin}>

            {/* Email */}
            <div className="mb-4">
              <label className="label">
                <span className="label-text font-semibold">
                  Email
                </span>
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                className="input input-bordered w-full"
                required
              />
            </div>

            {/* Password */}
            <div className="mb-6">
              <label className="label">
                <span className="label-text font-semibold">
                  Password
                </span>
              </label>

              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                className="input input-bordered w-full"
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-full text-lg"
            >
              Login
            </button>

          </form>

          <div className="divider">OR</div>

          {/* Google Login */}
          <button
            onClick={handleGoogleLogin}
            className="btn btn-outline btn-primary w-full mb-3"
          >
            Continue with Google
          </button>

          {/* GitHub Login */}
          <button
            onClick={handleGithubLogin}
            className="btn btn-outline btn-primary w-full mb-3"
          >
            Continue with GitHub
          </button>

          {error && (
            <p className="text-red-500 text-center mt-4 text-sm">
              {error}
            </p>
          )}

          <p className="text-center mt-6">
            Don't have an account?

            <Link
              to="/register"
              className="text-primary font-bold ml-2"
            >
              Register
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Login;
