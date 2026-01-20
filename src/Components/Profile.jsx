import React, { useState } from "react";
import useAuth from "../useAuth";
import { updateProfile } from "firebase/auth";
import Swal from "sweetalert2";

const Profile = () => {
  const { user, setUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user.displayName || "");
  const [photoURL, setPhotoURL] = useState(user.photoURL || "");
  const [loading, setLoading] = useState(false);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateProfile(user, { displayName: name, photoURL });
      // Update local user state
      setUser({ ...user, displayName: name, photoURL });

      Swal.fire({
        icon: "success",
        title: "Profile Updated",
        text: "Your profile has been updated successfully ✅",
        timer: 2000,
        showConfirmButton: false,
      });

      setIsEditing(false);
    } catch (error) {
      console.log(error);
      Swal.fire({
        icon: "error",
        title: "Update Failed",
        text: error.message,
        timer: 3000,
        showConfirmButton: false,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-start p-6">
      <div className="max-w-md w-full bg-white shadow-lg rounded-3xl p-8 mt-10">
        <h2 className="text-2xl font-semibold mb-5 text-center">My Profile</h2>

        {/* Profile Info */}
        <div className="flex flex-col items-center gap-3 mb-5">
          <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-green-500">
            <img
              src={
                user.photoURL ||
                "https://www.pngplay.com/wp-content/uploads/12/User-Avatar-Profile-Transparent-Clip-Art-PNG.png"
              }
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
          <h3 className="text-3xl font-medium">{user.displayName || "No Name"}</h3>
          <p className="text-gray-500 text-xl">{user.email || "No Email"}</p>
        </div>

        {/* Edit Toggle Button */}
        <div className="text-center mb-5 bg-black">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="text-white font-bold  hover:underline font-medium"
          >
            {isEditing ? "Cancel Edit" : "Edit Profile"}
          </button>
        </div>

        {/* Editable Form */}
        {isEditing && (
          <form onSubmit={handleUpdateProfile} className="flex flex-col gap-4">
            <div>
              <label className="block text-gray-700 mb-1">Display Name:</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter new name"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-1">Photo URL:</label>
              <input
                type="url"
                value={photoURL}
                onChange={(e) => setPhotoURL(e.target.value)}
                placeholder="Enter new photo URL"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition"
            >
              {loading ? "Updating..." : "Update Profile"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Profile;
