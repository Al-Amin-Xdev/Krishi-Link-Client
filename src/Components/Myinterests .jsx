import React, { useEffect, useState } from "react";
import useAxios from "../useAxios";
import useAuth from "../useAuth";

const Myinterests = () => {
  const [interests, setInterests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sortOption, setSortOption] = useState("status");

  const axios = useAxios();
  const { user } = useAuth();

  useEffect(() => {
    if (!user?.email) return;

    const fetchInterests = async () => {
      setLoading(true);
      setError("");

      try {
        const { data } = await axios.get("/allproducts");
        const matchedRequests = [];

        data.forEach((product) => {
          if (Array.isArray(product.interest)) {
            product.interest.forEach((i) => {
              if (i.buyerEmail === user.email) {
                matchedRequests.push({
                  cropId: product._id,
                  cropName: product.cropName,
                  ownerName: product.ownerName,
                  quantity: i.quantity,
                  message: i.message,
                  status: i.status,
                });
              }
            });
          }
        });

        setInterests(matchedRequests);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch your interest requests.");
      } finally {
        setLoading(false);
      }
    };

    fetchInterests();
  }, [axios, user?.email]);

  const sortedInterests = [...interests].sort((a, b) => {
    if (sortOption === "status") {
      const order = { pending: 1, accepted: 2, rejected: 3 };
      return order[a.status] - order[b.status];
    } else if (sortOption === "quantityAsc") {
      return a.quantity - b.quantity;
    } else if (sortOption === "quantityDesc") {
      return b.quantity - a.quantity;
    } else if (sortOption === "cropName") {
      return a.cropName.localeCompare(b.cropName);
    } else if (sortOption === "ownerName") {
      return a.ownerName.localeCompare(b.ownerName);
    } else {
      return 0;
    }
  });

  if (loading)
    return <p className="text-center mt-10 text-gray-700 animate-pulse">Loading your requests...</p>;

  if (error)
    return <p className="text-center mt-10 text-red-500">{error}</p>;

  if (!interests.length)
    return (
      <p className="text-center mt-10 text-gray-500">
        You have not sent any interest requests yet.
      </p>
    );

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center sm:text-left">
        My Interest Requests
      </h2>

      {/* Sorting Dropdown */}
      <div className="flex justify-end mb-4">
        <label className="mr-2 font-medium text-gray-700">Sort By:</label>
        <select
          className="border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
        >
          <option value="status">Status (Pending → Accepted → Rejected)</option>
          <option value="quantityAsc">Quantity Ascending</option>
          <option value="quantityDesc">Quantity Descending</option>
          <option value="cropName">Crop Name (A → Z)</option>
          <option value="ownerName">Owner Name (A → Z)</option>
        </select>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto rounded-lg shadow-lg border border-gray-200">
        <table className="min-w-full bg-white">
          <thead className="bg-gradient-to-r from-green-400 to-green-600 text-white">
            <tr>
              <th className="text-left px-4 py-3">Crop Name</th>
              <th className="text-left px-4 py-3">Owner</th>
              <th className="text-left px-4 py-3">Quantity</th>
              <th className="text-left px-4 py-3">Message</th>
              <th className="text-left px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {sortedInterests.map((i, index) => (
              <tr
                key={i.cropId + index}
                className={`transition-all duration-300 hover:bg-green-50 ${
                  index % 2 === 0 ? "bg-white" : "bg-gray-50"
                }`}
              >
                <td className="px-4 py-3 text-gray-800 font-medium">{i.cropName}</td>
                <td className="px-4 py-3 text-gray-700">{i.ownerName}</td>
                <td className="px-4 py-3 text-gray-700">{i.quantity}</td>
                <td className="px-4 py-3 text-gray-700">{i.message}</td>
                <td className="px-4 py-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      i.status === "pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : i.status === "accepted"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {i.status.toUpperCase()}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Myinterests;
