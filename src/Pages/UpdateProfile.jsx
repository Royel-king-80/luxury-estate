import { useContext, useState } from "react";
import { getAuth, updateProfile } from "firebase/auth";
import { toast } from "react-toastify";
import { AuthContext } from "../Provider/AuthProvider";
import useTitle from "../Hooks/useTitle";

const UpdateProfile = () => {
  useTitle("LuxeNest | Update Profile");

  const { user } = useContext(AuthContext);

  const auth = getAuth();

  const [name, setName] = useState(
    user?.displayName || ""
  );

  const [photo, setPhoto] = useState(
    user?.photoURL || ""
  );

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await updateProfile(auth.currentUser, {
        displayName: name,
        photoURL: photo,
      });

      toast.success("Profile Updated Successfully");
    } catch (error) {
      toast.error(error.message);
    }
  };

  if (!user) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-12 px-6">
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">

          <h2 className="text-3xl font-bold text-center mb-6">
            Update Profile
          </h2>

          <form onSubmit={handleUpdate}>

            <div className="mb-4">
              <label className="font-semibold">
                Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                className="input input-bordered w-full mt-2"
              />
            </div>

            <div className="mb-4">
              <label className="font-semibold">
                Email
              </label>

              <input
                type="email"
                value={user.email}
                readOnly
                className="input input-bordered w-full mt-2"
              />
            </div>

            <div className="mb-4">
              <label className="font-semibold">
                Photo URL
              </label>

              <input
                type="text"
                value={photo}
                onChange={(e) =>
                  setPhoto(e.target.value)
                }
                className="input input-bordered w-full mt-2"
              />
            </div>

            <div className="flex justify-center mb-6">
              <img
                src={
                  photo ||
                  "https://i.ibb.co/4pDNDk1/avatar.png"
                }
                alt="Profile"
                className="w-24 h-24 rounded-full object-cover border"
              />
            </div>

            <button
              type="submit"
              className="btn btn-warning w-full"
            >
              Save Changes
            </button>

          </form>

        </div>
      </div>
    </div>
  );
};

export default UpdateProfile;
