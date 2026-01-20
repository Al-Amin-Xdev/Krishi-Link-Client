import { useContext, useState } from "react";
import { useLoaderData } from "react-router";
import AuthContext from "../AuthProvider/AuthContext";
import Swal from "sweetalert2";
import useAxios from "../useAxios";

const CropDetails = () => {
  const data = useLoaderData();
  const axios = useAxios();
  const { user } = useContext(AuthContext);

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
  } = data;

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    userName: user?.displayName || "",
    userEmail: user?.email || "",
    quantity: "",
    message: "",
  });

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle interest submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.quantity || !formData.message) {
      Swal.fire("Error", "Please fill all fields", "error");
      return;
    }

    try {
      setLoading(true);

      const interestData = {
        buyerName: formData.userName,
        buyerEmail: formData.userEmail,
        quantity: Number(formData.quantity),
        message: formData.message,
      };

      const response = await axios.patch(`/allproducts/${_id}/interest`, interestData);

      if (!response.data.success) {
        throw new Error(response.data.message || "Failed to submit interest");
      }

      Swal.fire({
        icon: "success",
        title: "Request Sent",
        text: "Your interest has been submitted successfully",
        timer: 1800,
        showConfirmButton: false,
      });

      setFormData({ ...formData, quantity: "", message: "" });
    } catch (error) {
      console.error("Error submitting interest:", error);
      Swal.fire("Error", error.message || "Failed to submit interest", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-10 px-4">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg border overflow-hidden">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 lg:p-10">
          {/* Image */}
          <div className="aspect-[4/3] rounded-xl overflow-hidden bg-gray-100">
            <img
              src={image}
              alt={cropName}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col justify-between">
            <div>
              <h1 className="text-3xl font-semibold text-gray-900">{cropName}</h1>
              <p className="text-sm text-gray-500 mt-1">
                Listed by <span className="font-medium">{ownerName}</span>
              </p>

              <p className="mt-4 text-gray-700 leading-relaxed">{description}</p>

              <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
                <Info label="Category" value={category} />
                <Info label="Available Quantity" value={quantityAvailable} />
                <Info label="Price" value={`${pricePerUnit} / ${unit}`} />
                <Info
                  label="Posted"
                  value={new Date(postedDate).toLocaleDateString()}
                />
              </div>
            </div>

            <div className="mt-6 text-sm text-gray-500">
              Owner Contact: <span className="font-medium">{ownerEmail}</span>
            </div>
          </div>
        </div>

        {/* Interest Form */}
        {user?.email !== ownerEmail && (
          <div className="border-t bg-gray-50 p-6 lg:p-10">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
              Interested in this crop?
            </h2>

            <form
              onSubmit={handleSubmit}
              className="max-w-2xl mx-auto bg-white border rounded-xl p-6 grid grid-cols-1 sm:grid-cols-2 gap-5"
            >
              <Input label="Your Name" value={formData.userName} readOnly />
              <Input label="Email" value={formData.userEmail} readOnly />

              <Input
                label="Requested Quantity"
                name="quantity"
                type="number"
                min="1"
                value={formData.quantity}
                onChange={handleChange}
              />

              <div className="sm:col-span-2">
                <Textarea
                  label="Message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full h-11 rounded-lg text-white font-medium transition ${
                    loading ? "bg-gray-400" : "bg-green-600 hover:bg-green-700"
                  }`}
                >
                  {loading ? "Submitting..." : "Submit Interest"}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default CropDetails;

/* ---------- Reusable Components ---------- */
const Info = ({ label, value }) => (
  <div>
    <p className="text-gray-500 text-xs">{label}</p>
    <p className="font-medium text-gray-900">{value}</p>
  </div>
);

const Input = ({ label, ...props }) => (
  <div className="flex flex-col gap-1">
    <label className="text-sm font-medium text-gray-700">{label}</label>
    <input
      {...props}
      required={!props.readOnly}
      className="h-11 rounded-lg border px-3 text-sm focus:ring-2 focus:ring-green-500 focus:outline-none bg-white disabled:bg-gray-100"
    />
  </div>
);

const Textarea = ({ label, ...props }) => (
  <div className="flex flex-col gap-1">
    <label className="text-sm font-medium text-gray-700">{label}</label>
    <textarea
      {...props}
      rows="3"
      required
      className="rounded-lg border px-3 py-2 text-sm resize-none focus:ring-2 focus:ring-green-500 focus:outline-none"
    />
  </div>
);
