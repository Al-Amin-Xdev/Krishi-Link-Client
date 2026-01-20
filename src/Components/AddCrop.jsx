import React from "react";
import useAuth from "../useAuth";
import useAxios from "../useAxios";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";

const AddCrop = () => {
  const { user } = useAuth();
  const axios = useAxios();
  const navigate = useNavigate(); 
  const token = user?.accessToken;

  const handleAddCrop = async (event) => {
    event.preventDefault();
    const form = event.target;

    const newCrop = {
      cropName: form.cropName.value,
      category: form.category.value,
      description: form.description.value,
      quantityAvailable: form.quantityAvailable.value,
      unit: form.unit.value,
      pricePerUnit: form.pricePerUnit.value,
      location: form.location.value,
      postedDate: new Date().toISOString(),
      ownerId: user?.uid,
      ownerName: user?.displayName || "",
      ownerEmail: user?.email,
      image: form.image.value,
      interest: [],
    };

    try {
      const response = await axios.post("/allproducts", newCrop, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      Swal.fire({
        icon: "success",
        title: "Added!",
        text: "Your crop has been added successfully ✅",
        timer: 2000,
        showConfirmButton: false,
        
      });

      form.reset();

        // ✅ Redirect user to /myposts after 2 seconds (so Swal shows first)
      setTimeout(() => {
        navigate("/mypost");
      }, 2000);


    } catch (error) {
      console.error(error);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Something went wrong!",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 flex items-center justify-center">
      <div className="max-w-3xl w-full bg-white rounded-3xl shadow-xl p-8 sm:p-10 transition-transform transform hover:scale-105">
        <h2 className="text-4xl font-extrabold text-green-600 mb-6 text-center">
          Add New Crop
        </h2>

        <form onSubmit={handleAddCrop} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Crop Name */}
          <div className="sm:col-span-2">
            <label className="block text-gray-700 mb-2 font-medium">Crop Name</label>
            <input
              type="text"
              name="cropName"
              placeholder="Enter crop name"
              required
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-500"
            />
          </div>

          {/* Category */}
          <div className="sm:col-span-2">
            <label className="block text-gray-700 mb-2 font-medium">Category</label>
            <input
              type="text"
              name="category"
              placeholder="Enter category"
              required
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-500"
            />
          </div>

          {/* Description */}
          <div className="sm:col-span-2">
            <label className="block text-gray-700 mb-2 font-medium">Description</label>
            <textarea
              name="description"
              placeholder="Enter crop description"
              required
              rows="4"
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-500 resize-none"
            />
          </div>

          {/* Quantity & Unit */}
          <div>
            <label className="block text-gray-700 mb-2 font-medium">Quantity Available</label>
            <input
              type="number"
              name="quantityAvailable"
              placeholder="Enter quantity"
              required
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2 font-medium">Unit</label>
            <input
              type="text"
              name="unit"
              placeholder="kg, pcs..."
              required
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-500"
            />
          </div>

          {/* Price & Location */}
          <div>
            <label className="block text-gray-700 mb-2 font-medium">Price per Unit</label>
            <input
              type="number"
              name="pricePerUnit"
              placeholder="Enter price"
              required
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2 font-medium">Location</label>
            <input
              type="text"
              name="location"
              placeholder="Enter location"
              required
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-500"
            />
          </div>

          {/* Image URL */}
          <div className="sm:col-span-2">
            <label className="block text-gray-700 mb-2 font-medium">Image URL</label>
            <input
              type="text"
              name="image"
              placeholder="Enter image URL"
              required
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-500"
            />
          </div>

          {/* Owner Info */}
          <div>
            <label className="block text-gray-700 mb-2 font-medium">Owner Name</label>
            <input
              type="text"
              name="ownerName"
              value={user?.displayName || ""}
              readOnly
              className="w-full px-4 py-3 border rounded-xl bg-gray-100 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2 font-medium">Owner Email</label>
            <input
              type="email"
              name="ownerEmail"
              value={user?.email || ""}
              readOnly
              className="w-full px-4 py-3 border rounded-xl bg-gray-100 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          {/* Submit Button */}
          <div className="sm:col-span-2 mt-4">
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-green-400 to-green-600 text-white font-bold rounded-2xl hover:from-green-500 hover:to-green-700 transition-all duration-300 shadow-lg"
            >
              Add Crop
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCrop;
