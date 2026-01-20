import React, { useEffect, useState } from "react";
import useAuth from "../useAuth";
import useAxios from "../useAxios";
import Swal from "sweetalert2";

const Myposts = () => {
  const { user } = useAuth();
  const axios = useAxios();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("posts"); // 'posts' or 'requests'

  useEffect(() => {
    if (!user?.email) return;

    const fetchProducts = async () => {
      setLoading(true);
      setError("");

      try {
        const { data } = await axios.get("/allproducts");
        const myProducts = data.filter((p) => p.ownerEmail === user.email);
        setProducts(myProducts);
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || "Failed to fetch products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [user?.email, axios]);

  const handleInterestUpdate = async (productId, interestId, status) => {
    try {
      const { data } = await axios.patch(`/allproducts/${productId}/interest`, {
        interestId,
        status,
      });

      if (data.success) {
        Swal.fire({
          icon: "success",
          title: "Success",
          text: "Interest status updated",
          timer: 1500,
          showConfirmButton: false,
        });

        setProducts((prev) =>
          prev.map((p) =>
            p._id === productId
              ? {
                  ...p,
                  interest: p.interest.map((i) =>
                    i._id === interestId ? { ...i, status } : i
                  ),
                }
              : p
          )
        );
      }
    } catch (err) {
      console.error(err);
      Swal.fire(
        "Error",
        err.response?.data?.message || "Failed to update",
        "error"
      );
    }
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;
  if (!products.length)
    return (
      <p className="text-center mt-10">You have not posted any crops yet.</p>
    );

  const allRequests = products.flatMap((p) =>
    (p.interest || []).map((i) => ({
      productId: p._id,
      productName: p.cropName,
      ...i,
    }))
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Tabs */}
      <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-2 sm:space-y-0 mb-8">
        <button
          onClick={() => setActiveTab("posts")}
          className={`flex-1 py-3 rounded-full font-semibold transition-all duration-300 ${
            activeTab === "posts"
              ? "bg-gradient-to-r from-green-400 to-green-600 text-white shadow-lg"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          My Posts
        </button>
        <button
          onClick={() => setActiveTab("requests")}
          className={`flex-1 py-3 rounded-full font-semibold transition-all duration-300 ${
            activeTab === "requests"
              ? "bg-gradient-to-r from-green-400 to-green-600 text-white shadow-lg"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          Buyer Requests
        </button>
      </div>

      {/* My Posts Tab */}
      {activeTab === "posts" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product._id}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col"
            >
              {/* Crop Image */}
              <div className="h-48 w-full overflow-hidden bg-gray-100">
                <img
                  src={product.image}
                  alt={product.cropName}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Crop Details */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">
                    {product.cropName}
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    {product.category}
                  </p>
                  <p className="text-gray-700 text-sm mt-2 line-clamp-3">
                    {product.description}
                  </p>
                </div>

                <div className="mt-4 flex justify-between items-center">
                  <div className="text-sm font-medium text-gray-900">
                    {product.pricePerUnit} / {product.unit}
                  </div>
                  <div className="text-xs text-gray-500">
                    Qty: {product.quantityAvailable}
                  </div>
                </div>

                <div className="mt-3 text-xs text-gray-500">
                  Posted: {new Date(product.postedDate).toLocaleDateString()}
                </div>

                {/* Buttons */}
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={async () => {
                      const token = await user.getIdToken();
                      // Simple prompt modal for editing (can replace with a proper modal)
                      const newName = prompt(
                        "Enter new crop name:",
                        product.cropName
                      );
                      const newQty = prompt(
                        "Enter new quantity:",
                        product.quantityAvailable
                      );

                      if (!newName || !newQty) return;

                      try {
                        await axios.put(
                          `/allproducts/${product._id}`,
                          {
                            cropName: newName,
                            quantityAvailable: Number(newQty),
                          },
                          { headers: { Authorization: `Bearer ${token}` } }
                        );
                        Swal.fire(
                          "Updated!",
                          "Crop updated successfully.",
                          "success"
                        );
                        // Refresh products
                        const { data } = await axios.get("/allproducts");
                        const myProducts = data.filter(
                          (p) => p.ownerEmail === user.email
                        );
                        setProducts(myProducts);
                      } catch (err) {
                        console.error(err);
                        Swal.fire("Error", "Failed to update crop.", "error");
                      }
                    }}
                    className="w-1/2 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition"
                  >
                    Edit
                  </button>

                  <button
                    onClick={async () => {
                      const confirm = await Swal.fire({
                        title: "Are you sure?",
                        text: "This crop will be permanently deleted!",
                        icon: "warning",
                        showCancelButton: true,
                        confirmButtonColor: "#dc2626",
                        cancelButtonColor: "#6b7280",
                        confirmButtonText: "Yes, delete it!",
                      });

                      if (confirm.isConfirmed) {
                        try {
                          const token = await user.getIdToken();
                          const res = await axios.delete(
                            `/allproducts/${product._id}`,
                            {
                              headers: { Authorization: `Bearer ${token}` },
                            }
                          );
                          Swal.fire("Deleted!", res.data.message, "success");
                          // Refresh products
                          const { data } = await axios.get("/allproducts");
                          const myProducts = data.filter(
                            (p) => p.ownerEmail === user.email
                          );
                          setProducts(myProducts);
                        } catch (err) {
                          console.error(err);
                          Swal.fire("Error", "Failed to delete crop.", "error");
                        }
                      }
                    }}
                    className="w-1/2 py-2 rounded-lg bg-red-600 text-white text-sm font-medium hover:bg-red-700 transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Buyer Requests Tab */}
      {activeTab === "requests" && (
        <div className="overflow-x-auto bg-white rounded-2xl border shadow-md p-4">
          {allRequests.length === 0 ? (
            <p className="text-center text-gray-500 py-10">
              No buyer requests yet.
            </p>
          ) : (
            <table className="min-w-full text-sm">
              <thead className="bg-gray-100 text-gray-700">
                <tr>
                  <th className="p-3 text-left">Product</th>
                  <th className="p-3 text-left">Buyer</th>
                  <th className="p-3 text-center">Qty</th>
                  <th className="p-3 text-left">Message</th>
                  <th className="p-3 text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {allRequests.map((r) => (
                  <tr key={r._id} className="border-t hover:bg-gray-50">
                    <td className="p-3 font-medium">{r.productName}</td>
                    <td className="p-3">{r.buyerName}</td>
                    <td className="p-3 text-center">{r.quantity}</td>
                    <td className="p-3">{r.message}</td>
                    <td className="p-3 text-center space-x-2">
                      {r.status === "pending" ? (
                        <>
                          <button
                            onClick={() =>
                              handleInterestUpdate(
                                r.productId,
                                r._id,
                                "accepted"
                              )
                            }
                            className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md text-xs transition"
                          >
                            Accept
                          </button>
                          <button
                            onClick={async () => {
                              // Reject and remove from UI immediately
                              try {
                                const res = await handleInterestUpdate(
                                  r.productId,
                                  r._id,
                                  "rejected"
                                );
                                if (res) {
                                  // Dynamically remove rejected request from allRequests
                                  setProducts((prevProducts) =>
                                    prevProducts.map((p) =>
                                      p._id === r.productId
                                        ? {
                                            ...p,
                                            interest: p.interest.filter(
                                              (i) => i._id !== r._id
                                            ),
                                          }
                                        : p
                                    )
                                  );
                                }
                              } catch (err) {
                                console.error(err);
                              }
                            }}
                            className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-md text-xs transition"
                          >
                            Reject
                          </button>
                        </>
                      ) : (
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            r.status === "accepted"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {r.status.toUpperCase()}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}





      
    </div>
  );
};

export default Myposts;
