import React from "react";
import { NavLink } from "react-router";

const AllCropsPage = ({ datas }) => {
  const {
    _id,
    cropName,
    image,
    category,
    description,
    pricePerUnit,
    unit,
    quantityAvailable,
    postedDate,
    ownerName,
    ownerEmail,
  } = datas;

  return (
    <div className="w-full">
      <div className="max-w-sm mx-auto bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col h-full transition-transform transform hover:scale-105 duration-300">
        {/* Crop Image */}
        <figure className="w-full h-64 md:h-72 lg:h-80 overflow-hidden bg-gray-100">
          {image ? (
            <img
              src={image}
              alt={cropName}
              className="w-full h-full object-cover object-center rounded-t-2xl transition-transform duration-300 transform hover:scale-110"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              No Image
            </div>
          )}
        </figure>

        {/* Crop Info */}
        <div className="p-6 flex flex-col justify-between flex-grow">
          <div className="mb-4">
            <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 truncate">
              {cropName}
            </h2>
            <h3 className="text-gray-500 font-medium mt-1 truncate">
              Owner: {ownerName}
            </h3>
          </div>

          <p className="text-gray-600 text-sm mb-4 line-clamp-3">
            {description || "No description available."}
          </p>

          {/* Crop Details Grid */}
          <div className="grid grid-cols-2 gap-4 text-gray-700 font-medium mb-4 text-sm md:text-base">
            <div className="space-y-1">
              <p>
                Quantity:{" "}
                <span className="font-semibold">{quantityAvailable}</span>
              </p>
              <p>
                Price:{" "}
                <span className="font-semibold">
                  {pricePerUnit} / {unit}
                </span>
              </p>
            </div>
            <div className="space-y-1">
              <p>
                Category: <span className="font-semibold">{category}</span>
              </p>
              <p className="break-all">
                Email: <span className="font-semibold">{ownerEmail}</span>
              </p>
              <p>
                Posted:{" "}
                <span className="font-semibold">
                  {new Date(postedDate).toLocaleDateString()}
                </span>
              </p>
            </div>
          </div>

          {/* View Details Button */}
          <NavLink to={`/cropdetails/${_id}`}>
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-300">
              View Crop Details
            </button>
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default AllCropsPage;
