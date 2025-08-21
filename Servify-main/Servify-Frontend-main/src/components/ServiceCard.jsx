import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart } from "../utils/cartSlice";
import { viewService } from "../utils/serviceSlice";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const ServiceCard = ({ serviceData, itemState }) => {
  const cartItems = useSelector((store) => store.cart.cart);
  const currentItem = cartItems.find((item) => item.name === serviceData.name);
  const cartQuantity = currentItem ? currentItem.quantity : 0;
  const { image_url, name, description, price } = serviceData;
  const dispatch = useDispatch();

  const navigate = useNavigate();

  const goToServiceDetails = () => {
    dispatch(viewService(serviceData));
    navigate("/servicedetails");
  };

  const handleAddToCart = () => {
  console.log("[ServiceCard.jsx] Adding to cart:", serviceData);
    dispatch(addToCart(serviceData));
    toast.success(`${name} added to Cart`);
  };

  const handleAddMinus = (operation) => {
    if (operation) {
      dispatch(addToCart(serviceData));
      toast.success(`${name} added to Cart`);
    } else {
      dispatch(removeFromCart(name));
      toast.success(`${name} removed from Cart`);
    }
  };

  return (
    <div
      id="slider-boxes"
      className="w-[280px] h-[400px] flex flex-col justify-between border-2 border-gray-300 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:scale-105"
    >
      <div className="w-full h-32 bg-gray-200 flex items-center justify-center rounded-t-lg overflow-hidden">
        {/* Always show hair_cut.jpg for Hair Cut service */}
        {/* Always show hair_cut.jpg for Hair Cut service and hair_color.jpg for Hair Coloring service */}
        {/* Always show hair_cut.jpg for Hair Cut, hair_color.jpg for Hair Coloring, and facial.jpg for Facial service */}
        {/* Always show hair_cut.jpg for Hair Cut, hair_color.jpg for Hair Coloring, facial.jpg for Facial, and manicure.jpg for Manicure service */}
        {/* Show mens_haircut.jpg for Hair Cut in Men's Salon & Massage, otherwise hair_cut.jpg for Hair Cut in other categories */}
        {/* Show beard_trim.jpg for Beard Trim in Men's Salon & Massage, mens_haircut.jpg for Hair Cut in Men's Salon & Massage, and keep all previous logic */}
        {/* Always show beard_trim.jpg for Beard Trim, regardless of category */}
        {/* Always show head_massage.jpg for Head Massage, beard_trim.jpg for Beard Trim, and all previous custom logic */}
        {/* Always show body_massage.jpg for Body Massage, head_massage.jpg for Head Massage, and all previous custom logic */}
        <img
          src={
            name && name.includes("Wiring")
              ? "wiring.jpg"
              : name && name.includes("Switch")
              ? "switch.jpg"
              : name && name.includes("Fan")
              ? "fan_install.jpg"
              : name && name.includes("Emergency")
              ? "emergency.jpg"
              : name === "AC Installation"
              ? "ac_install.jpg"
              : name === "AC Gas Refill"
              ? "ac_gas.jpg"
              : name === "AC Service"
              ? "ac_service.jpg"
              : name === "AC Repair"
              ? "acrepair.jpg"
              : name === "Sofa Cleaning"
              ? "sofa_clean.jpg"
              : name === "Carpet Cleaning"
              ? "carpet.jpg"
              : name === "Curtain Cleaning"
              ? "curtain.jpg"
              : name === "Mattress Cleaning"
              ? "matress.jpg"
              : (name === "Wiring Install" || name === "Wiring Installation") && (serviceData.category === "Electrician" || serviceData.category_name === "Electrician")
              ? "wiring.jpg"
              : name === "Body Massage"
              ? "body_massage.jpg"
              : name === "Head Massage"
              ? "head_massage.jpg"
              : name === "Beard Trim"
              ? "beard_trim.jpg"
              : name === "Hair Cut" && (serviceData.category === "Men's Salon & Massage" || serviceData.category_name === "Men's Salon & Massage")
              ? "menhair.jpg"
              : name === "Hair Cut"
              ? "hair_cut.jpg"
              : name === "Hair Coloring"
              ? "hair_color.jpg"
              : name === "Facial"
              ? "facial.jpg"
              : name === "Manicure"
              ? "manicure.jpg"
              : image_url || "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80"
          }
          alt={name}
          className="w-full h-40 object-cover rounded-t-lg"
        />
      </div>
      <div className="flex flex-col gap-y-2 p-4">
        <h1 className="text-lg font-semibold text-gray-800 min-h-[50px] flex items-center">
          {name}
        </h1>
        {description.length > 70 ? (
          <p className="text-sm text-gray-600">
            {description.substring(0, 70)}...
          </p>
        ) : (
          <p className="text-sm text-gray-600">{description}</p>
        )}
        <p className="text-md font-bold text-indigo-600">₹{price}</p>
        <div className="flex gap-x-2 mt-4">
          {itemState ? (
            cartQuantity === 0 ? (
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-green-500 hover:bg-green-600 text-white border-2 border-green-500 hover:border-green-600 rounded-lg py-2 transition-all duration-200 flex items-center justify-center gap-x-2"
              >
                Add<i className="fa-solid fa-plus"></i>
              </button>
            ) : (
              <div className="flex items-center gap-x-2">
                <button
                  onClick={() => handleAddMinus(false)}
                  className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold rounded-full w-8 h-8 flex items-center justify-center transition-all duration-200"
                >
                  <i className="fa-solid fa-minus"></i>
                </button>
                <span className="text-lg font-semibold">{cartQuantity}</span>
                <button
                  onClick={() => handleAddMinus(true)}
                  className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold rounded-full w-8 h-8 flex items-center justify-center transition-all duration-200"
                >
                  <i className="fa-solid fa-plus"></i>
                </button>
              </div>
            )
          ) : (
            <div className="flex items-center gap-x-2">
              <button
                onClick={() => handleAddMinus(false)}
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold rounded-full w-8 h-8 flex items-center justify-center transition-all duration-200"
              >
                <i className="fa-solid fa-minus"></i>
              </button>
              <span className="text-lg font-semibold">{cartQuantity}</span>
              <button
                onClick={() => handleAddMinus(true)}
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold rounded-full w-8 h-8 flex items-center justify-center transition-all duration-200"
              >
                <i className="fa-solid fa-plus"></i>
              </button>
            </div>
          )}
          {itemState && (
            <button
              onClick={goToServiceDetails}
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white border-2 border-blue-500 hover:border-blue-600 rounded-lg py-2 transition-all duration-200 flex items-center justify-center gap-x-2"
            >
              Details
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
