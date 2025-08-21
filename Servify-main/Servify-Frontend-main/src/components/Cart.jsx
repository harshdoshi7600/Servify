import { useDispatch, useSelector } from "react-redux";
import ServiceCard from "./ServiceCard";
import { clearCart } from "../utils/cartSlice";
import persistor from "../utils/persistor";
import { Link, useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import axiosInstance from "../utils/axiosInstance";
import toast from "react-hot-toast";
import { useState } from "react";

const Cart = () => {
  const cart = useSelector((store) => store.cart.cart);
  const dispatch = useDispatch();
console.log("[Cart.jsx] Cart contents:", cart);
  const navigate = useNavigate();

  const orderPlaceServices = cart.map(({ id, quantity }) => ({ id, quantity }));

  const [couponCode, setCouponCode] = useState("");
  const [couponError, setCouponError] = useState("");
  const [couponSuccess, setCouponSuccess] = useState("");

  const [paymentStatus, setPaymentStatus] = useState("Pending");
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('UPI'); // Default selection
  const [showOrderSuccess, setShowOrderSuccess] = useState(false);

  const applyCouponCode = async () => {
  if (isApplyingCoupon) return;
  setIsApplyingCoupon(true);
  setCouponError("");
  setCouponSuccess("");
  try {
    // Example: Assume backend validates and applies coupon
    const response = await axiosInstance.post("/apply-coupon/", {
      coupon: couponCode,
      services: orderPlaceServices,
    });
    if (response.data.success) {
      setCouponSuccess("Coupon applied successfully!");
      setDiscountAmount(response.data.discount_amount || 0);
    } else {
      setCouponError(response.data.message || "Invalid coupon code.");
      setDiscountAmount(0);
    }
  } catch (error) {
    setCouponError("Failed to apply coupon.");
    setDiscountAmount(0);
  } finally {
    setIsApplyingCoupon(false);
  }
};

  const handleClearCart = async () => {
    dispatch(clearCart());
    await persistor.flush();
};

  let totalPrice = 0;

  // Calculate the total price
  cart.forEach((service) => {
    totalPrice += service.price * service.quantity;
  });

  // Format the total price for display
  const formattedTotalPrice = totalPrice.toFixed(2);

  const totalPriceWithGST = (formattedTotalPrice * 1.18).toFixed(2);

  // Remove old payment handler and add new order placement logic
  const handlePlaceOrder = async () => {
    if (isPlacingOrder) return;
    setIsPlacingOrder(true);
    // Clear cart immediately when placing order
    dispatch(clearCart());
    await persistor.flush();5
    await new Promise(res => setTimeout(res, 400));
    try {
      const response = await axiosInstance.post("/place-order/", {
        services: orderPlaceServices,
        payment_method: selectedPaymentMethod,
        total_price: totalPriceWithGST,
      });
      setPaymentStatus("Paid");
      dispatch(clearCart());
      console.log('[Cart.jsx] Cart after clear:', window.__APP_STORE__?.getState().cart.cart);
      await persistor.flush();
      console.log('[Cart.jsx] Persistor flushed after clear:', window.__APP_STORE__?.getState().cart.cart);
      // Add a short delay to ensure persistence
      // Wait extra time to ensure Redux-persist flush completes before navigating
      await new Promise(res => setTimeout(res, 700));
      navigate('/order-success');
    } catch (error) {
      let backendMsg = "There was an error placing your order.";
      if (error.response && error.response.data && error.response.data.error) {
        backendMsg = error.response.data.error;
      } else if (error.message) {
        backendMsg = error.message;
      }
      // Log request and response for debugging
      console.error('[Cart.jsx] Place order error:', error, '\nPayload:', {
        services: orderPlaceServices,
        payment_method: selectedPaymentMethod,
        total_price: totalPriceWithGST,
      });
      window.alert(`Order failed!\n${backendMsg}`);
      navigate("/orderhistory");
    } finally {
      setIsPlacingOrder(false);
    }
  };


  const verifyPayment = async (
    razorpay_payment_id,
    razorpay_order_id,
    razorpay_signature
  ) => {
    try {
      const response = await axiosInstance.post(
        "/verifypayment/",
        {
          razorpay_payment_id,
          razorpay_order_id,
          razorpay_signature,
        }
      );
      const { status } = response.data;
      if (status === "Paid") {
        await placeOrder(false); // Not COD
      } else {
        toast.error("Payment verification failed.");
      }
    } catch (error) {
      console.error("Verification failed:", error);
    }
  };

  const placeOrder = async (isCOD = false) => {
    if (isPlacingOrder) return;
    setIsPlacingOrder(true);
    // Clear cart immediately when placing order
    dispatch(clearCart());
    await persistor.flush();
    await new Promise(res => setTimeout(res, 400));
    try {
      const response = await axiosInstance.post("/place-order/", {
        services: orderPlaceServices,
      });
      setPaymentStatus("Paid");
      dispatch(clearCart());
await persistor.flush();
console.log('[Cart.jsx] Cart after clear:', window.__APP_STORE__?.getState().cart.cart);
toast.success("Order Placed !");
// Add a slightly longer delay to ensure persistence before navigation
await new Promise(res => setTimeout(res, 700));
      // Get orderId from backend if available, else use response.data.id or similar
      const orderId = response.data?.order_id || response.data?.id;
      // Prepare service details for review page
      const servicesForReview = cart.map(({ id, name }) => ({ id, name }));
      if (!isCOD) {
        navigate("/order-success", {
          state: { services: servicesForReview, orderId },
        });
      } else {
        // Show popup for COD
        toast.success("Order placed with Cash on Delivery!");
        // Optionally, redirect to order history after a short delay:
        setTimeout(() => {
          navigate("/orderhistory");
        }, 2000);
      }
    } catch (error) {
      let msg = "There was an error while placing the order!";
      if (error.response && error.response.data && error.response.data.error) {
        msg = error.response.data.error;
      }
      toast.error(msg);
      console.error("Order placement failed:", error);
    } finally {
      setIsPlacingOrder(false);
    }
  };

  

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-2 sm:px-6 md:px-12">
      <div className="fixed top-0 left-0 right-0 z-10">
        <Header />
      </div>
      <h1 className="text-3xl sm:text-4xl md:text-5xl text-center font-extrabold text-gray-800 mt-28 mb-6 leading-tight">
        Your Cart
      </h1>
      {cart.length > 0 ? (
        <>
          <div className="flex flex-wrap gap-4 sm:gap-6 justify-center mt-6 w-full sm:w-11/12 md:w-10/12 bg-gray-50 p-2 sm:p-6 md:p-8 shadow-lg mx-auto rounded-lg">
            {cart.map((service) => (
              <ServiceCard
                key={service.id}
                serviceData={service}
                itemState={false}
              />
            ))}
          </div>

          <div className="flex flex-col flex-grow w-full sm:w-11/12 md:w-10/12 mx-auto p-2 sm:p-6 bg-white shadow-lg rounded-lg mt-7">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">
              Order Summary
            </h2>
            <div className="space-y-2 sm:space-y-3">
              {cart.map((service) => (
                <div
                  key={service.id}
                  className="flex flex-col xs:flex-row sm:flex-row justify-between items-start sm:items-center border-b pb-2 gap-y-1 sm:gap-y-0"
                >
                  <div className="flex items-center gap-x-3">
  <img
    src={
      service.name && service.name.includes("Wiring")
        ? "wiring.jpg"
        : service.name && service.name.includes("Switch")
        ? "switch.jpg"
        : service.name && service.name.includes("Fan")
        ? "fan_install.jpg"
        : service.name && service.name.includes("Emergency")
        ? "emergency.jpg"
        : service.name === "AC Installation"
        ? "ac_install.jpg"
        : service.name === "AC Gas Refill"
        ? "ac_gas.jpg"
        : service.name === "AC Service"
        ? "ac_service.jpg"
        : service.name === "AC Repair"
        ? "acrepair.jpg"
        : service.name === "Sofa Cleaning"
        ? "sofa_clean.jpg"
        : service.name === "Carpet Cleaning"
        ? "carpet.jpg"
        : service.name === "Curtain Cleaning"
        ? "curtain.jpg"
        : service.name === "Mattress Cleaning"
        ? "matress.jpg"
        : (service.name === "Wiring Install" || service.name === "Wiring Installation") && (service.category === "Electrician" || service.category_name === "Electrician")
        ? "wiring.jpg"
        : service.name === "Body Massage"
        ? "body_massage.jpg"
        : service.name === "Head Massage"
        ? "head_massage.jpg"
        : service.name === "Beard Trim"
        ? "beard_trim.jpg"
        : service.name === "Hair Cut" && (service.category === "Men's Salon & Massage" || service.category_name === "Men's Salon & Massage")
        ? "menhair.jpg"
        : service.name === "Hair Cut"
        ? "hair_cut.jpg"
        : service.name === "Hair Coloring"
        ? "hair_color.jpg"
        : service.name === "Facial"
        ? "facial.jpg"
        : service.name === "Manicure"
        ? "manicure.jpg"
        : service.image_url
        || (service.category === "Women's Salon & Spa"
            ? "women_spa.jpg"
            : service.category === "Men's Salon & Massage"
            ? "men_spa.jpg"
            : service.category === "AC & Repair"
            ? "ac_repair.jpg"
            : service.category === "Sofa And Carpet Cleaning"
            ? "sofa_carpet.jpg"
            : service.category === "Electrician"
            ? "electrician.jpg"
            : "/default-service.jpg"
        )
    }
    alt={service.name}
    className="w-14 h-14 object-cover rounded-md border"
    style={{ minWidth: '56px', minHeight: '56px' }}
  />
  <span className="text-lg font-medium text-gray-700">
    {service.name}{" "}
    <span className="text-sm text-gray-500">
      <i className="fa-solid fa-xmark"></i>
    </span>
    <span className="text-md text-gray-500">
      {service.quantity}
    </span>
  </span>
</div>
                  <span className="text-lg font-semibold text-indigo-600">
                    ₹{(service.price * service.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
              <div className="flex flex-col">
                <div className="w-full flex flex-col sm:flex-row justify-end gap-x-6 sm:gap-x-10 items-end sm:items-center border-b pb-2">
                  <span className="text-lg font-medium text-gray-700">
                    Total Price:
                  </span>
                  <span className="text-lg font-semibold text-indigo-600">
                    ₹{formattedTotalPrice}
                  </span>
                </div>
                <div className="w-full flex flex-col sm:flex-row justify-end border-b pt-2 pb-2">
                  <span className="text-lg font-medium text-gray-700">
                    18% GST will be applied
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-y-2 gap-x-3 pt-2">
                <span className="text-lg font-medium text-gray-700">
                  Coupon Code :{" "}
                </span>
                <input
                  type="text"
                  aria-label="Coupon Code"
                  placeholder={
                    formattedTotalPrice < 100
                      ? "Total Price should be more than ₹100"
                      : "Enter Coupon code"
                  }
                  className={`p-2 w-full sm:w-1/3 md:w-1/4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent shadow-md ${
                    formattedTotalPrice < 100 &&
                    "cursor-not-allowed placeholder-red-500"
                  }`}
                  disabled={formattedTotalPrice < 100.0}
                  value={couponCode}
                  onChange={(e) => {
                    setCouponCode(e.target.value);
                    setCouponError("");
                    setCouponSuccess("");
                  }}
                  onKeyDown={(e) => { if (e.key === 'Enter') applyCouponCode(); }}
                />
                {isApplyingCoupon && <span className="ml-2 text-blue-500" aria-live="polite">Applying...</span>}
                {couponError && <span className="ml-2 text-red-600" aria-live="assertive">{couponError}</span>}
                {couponSuccess && <span className="ml-2 text-green-600" aria-live="polite">{couponSuccess}</span>}
                <button
                  disabled={formattedTotalPrice < 100.0 || isApplyingCoupon}
                  className={`py-2 px-6 font-semibold bg-green-500 hover:bg-green-600 border border-green-500 hover:border-green-600 text-white rounded-lg ${
                    (formattedTotalPrice < 100 || isApplyingCoupon) && "cursor-not-allowed opacity-50"
                  }`}
                  onClick={applyCouponCode}
                >
                  {isApplyingCoupon ? 'Applying...' : 'Apply'}
                </button>
              </div>
            </div>
            <div className="flex justify-between items-center mt-6 pt-4 border-t">
              <span className="text-lg sm:text-xl font-bold text-gray-800">
                Total Price With GST:
              </span>
              <div>
                <span className="text-lg sm:text-xl font-extrabold text-green-600">
                  ₹{totalPriceWithGST}
                </span>

                {/* Payment Method Selection */}
                <div className="flex flex-col gap-2 mt-4">
                  <label className="font-semibold text-gray-700 mb-1">Choose your preferred payment option. Your order will be saved and visible in your order history.</label>
                  <div className="flex flex-col gap-2">
                    <label className="flex items-center gap-2">
                      <input type="radio" name="paymentMethod" value="UPI" checked={selectedPaymentMethod === 'UPI'} onChange={() => setSelectedPaymentMethod('UPI')} />
                      <span>💳 UPI (Google Pay, PhonePe, Paytm, etc.)</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="radio" name="paymentMethod" value="Card" checked={selectedPaymentMethod === 'Card'} onChange={() => setSelectedPaymentMethod('Card')} />
                      <span>💳 Debit/Credit Card (Visa, MasterCard, RuPay)</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="radio" name="paymentMethod" value="Cash" checked={selectedPaymentMethod === 'Cash'} onChange={() => setSelectedPaymentMethod('Cash')} />
                      <span>💵 Cash on Service (Pay directly to the service provider)</span>
                    </label>
                  </div>
                </div>
                <button
                  className="ml-6 bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200"
                  onClick={handlePlaceOrder}
                  disabled={isPlacingOrder}
                >
                  {isPlacingOrder ? 'Placing Order...' : 'Place Order'}
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-center mt-8">
            <button
              className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-lg shadow-md transition-all duration-200"
              onClick={handleClearCart}
            >
              Clear Cart
            </button>
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center gap-y-2">
          <p className="text-xl text-gray-500 mt-10 text-center">
            Your cart is empty.
          </p>
          {paymentStatus === "Paid" && (
            <div className="flex items-center bg-green-100 border-l-4 border-green-500 text-green-700 p-4 max-w-md h-[150px] rounded-md my-5" tabIndex={0} aria-live="polite">
              <div className="flex">
                <div className="py-1">
                  <svg
                    className="h-6 w-6 text-green-500 mr-4"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <div>
                  <p className="font-bold">Order Confirmed!</p>
                  <p className="text-sm">
                    Congratulations! Your order has been successfully placed.
                  </p>
                  <button className="mt-2 px-4 py-1 bg-blue-600 text-white rounded focus:outline-none focus:ring-2 focus:ring-blue-400" onClick={()=>window.location.reload()}>Order Again</button>
                </div>
              </div>
            </div>
          )}
          <button className="bg-black rounded-lg text-white hover:bg-opacity-80 px-8 py-2">
            <Link to="/">Home</Link>
          </button>
        </div>
      )}
      <div className="bottom-0 left-0 right-0 -mb-12">
        <Footer />
      </div>

      {showOrderSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg shadow-lg p-8 flex flex-col items-center gap-4 max-w-sm w-full">
            <svg className="h-12 w-12 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <h2 className="text-2xl font-bold text-green-600">Order Successful!</h2>
            <p className="text-gray-700 text-center">Congratulations! Your order has been successfully placed and will appear in your order history.</p>
            <button
              className="mt-4 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
              onClick={() => { setShowOrderSuccess(false); navigate('/orderhistory'); }}
            >
              Go to Order History
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
export default Cart;