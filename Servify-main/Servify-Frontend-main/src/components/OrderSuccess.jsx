import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axiosInstance from "../utils/axiosInstance";
import toast from "react-hot-toast";

const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  // Expecting { services: [{id, name}], orderId } in state
  const { services = [], orderId } = location.state || {};

  const [reviews, setReviews] = useState(
    services.map((service) => ({
      service: service.id,
      rating: 0,
      comment: "",
      submitted: false,
    }))
  );

  const handleRatingChange = (index, rating) => {
    setReviews((prev) =>
      prev.map((r, i) =>
        i === index ? { ...r, rating } : r
      )
    );
  };

  const handleCommentChange = (index, comment) => {
    setReviews((prev) =>
      prev.map((r, i) =>
        i === index ? { ...r, comment } : r
      )
    );
  };

  const submitReview = async (index) => {
    const review = reviews[index];
    if (!review.rating || !review.comment) {
      toast.error("Please provide both rating and comment.");
      return;
    }
    try {
      await axiosInstance.post("/reviews/", {
        service: review.service,
        rating: review.rating,
        comment: review.comment,
        order: orderId,
      });
      setReviews((prev) =>
        prev.map((r, i) =>
          i === index ? { ...r, submitted: true } : r
        )
      );
      toast.success("Review submitted!");
    } catch (error) {
      toast.error("Failed to submit review.");
    }
  };

  if (!services.length) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <h2 className="text-2xl font-bold mb-4">No order found.</h2>
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded"
          onClick={() => navigate("/")}
        >
          Go Home
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold text-green-700 mb-4">
        Payment Successful!
      </h2>
      <p className="mb-6">Thank you for your order. Please review your services:</p>
      {services.map((service, idx) => (
        <div key={service.id} className="mb-6 border-b pb-4">
          <div className="font-semibold">{service.name}</div>
          <div className="flex items-center my-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                className={`text-2xl ${
                  reviews[idx].rating >= star ? "text-yellow-400" : "text-gray-300"
                }`}
                onClick={() => handleRatingChange(idx, star)}
                disabled={reviews[idx].submitted}
              >
                ★
              </button>
            ))}
          </div>
          <textarea
            className="w-full border rounded p-2 mb-2"
            placeholder="Write your review..."
            value={reviews[idx].comment}
            onChange={(e) => handleCommentChange(idx, e.target.value)}
            disabled={reviews[idx].submitted}
          />
          <button
            className={`bg-blue-600 text-white px-4 py-1 rounded ${
              reviews[idx].submitted ? "opacity-50 cursor-not-allowed" : ""
            }`}
            onClick={() => submitReview(idx)}
            disabled={reviews[idx].submitted}
          >
            {reviews[idx].submitted ? "Review Submitted" : "Submit Review"}
          </button>
        </div>
      ))}
      <button
        className="mt-6 bg-green-600 text-white px-4 py-2 rounded"
        onClick={() => navigate("/order-history")}
      >
        Go to Order History
      </button>
    </div>
  );
};

export default OrderSuccess;