import { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthContext } from "../Provider/AuthProvider";

const PrivateRouts = ({ children }) => {
  const { user, loading } = useContext(AuthContext);

  const location = useLocation();

  // Loading State
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  // User Logged In
  if (user) {
    return children;
  }

  // User Not Logged In
  return (
    <Navigate
      to="/login"
      state={location.pathname}
      replace
    />
  );
};

export default PrivateRouts;
