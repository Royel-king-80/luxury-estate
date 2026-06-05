import { useContext } from "react";
import { AuthContext } from "../Provider/AuthProvider";

const MyProfile = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="max-w-4xl mx-auto py-16 px-6">
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body items-center text-center">

          <img
            src={
              user?.photoURL ||
              "https://i.ibb.co/4pDNDk1/avatar.png"
            }
            alt="Profile"
            className="w-32 h-32 rounded-full"
          />

          <h2 className="text-3xl font-bold mt-4">
            {user?.displayName || "User"}
          </h2>

          <p className="text-gray-500">
            {user?.email}
          </p>

          <div className="mt-6">
            <p>
              Welcome to your profile dashboard.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default MyProfile;
