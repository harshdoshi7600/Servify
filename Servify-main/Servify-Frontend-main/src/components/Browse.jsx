import { useDispatch, useSelector } from "react-redux";
// Real photo for servicePic
const servicePic = "/mainspa.jpg";
import {
  GRID_IMG1,
  GRID_IMG2,
  GRID_IMG3,
  GRID_IMG4,
  GRID_IMG5,
  HOME_IMG1,
  HOME_IMG2,
} from "../utils/constants";
import { viewServiceCategory } from "../utils/serviceSlice";
import { useNavigate } from "react-router-dom";

const Browse = () => {
  const services = useSelector((store) => store.service.services);

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const goToCategoryDetails = (id) => {
    const category = services.filter((category) => category.id === id);
    dispatch(viewServiceCategory(category[0]));
    navigate("/categorydetails");
  };
  return (
    <div className="w-full pt-36">
      <div className="w-10/12 mx-auto p-10 flex justify-between relative">
        {/* Left Column: Info */}
        <div className="flex flex-col justify-center w-1/2 pr-10">
          <h1 className="text-4xl font-semibold mb-6">
            Home services at your <br /> doorstep
          </h1>
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-blue-500 mb-2">How it Works</h2>
            <ol className="list-decimal list-inside text-gray-700 space-y-1">
              <li>Choose a service category</li>
              <li>Book your preferred time slot</li>
              <li>Professional arrives at your doorstep</li>
              <li>Enjoy hassle-free service!</li>
            </ol>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-blue-500 mb-2">Why Choose Us?</h2>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              <li>Trusted by thousands</li>
              <li>Expert, background-checked professionals</li>
              <li>Transparent pricing</li>
              <li>24/7 customer support</li>
            </ul>
          </div>
        </div>
        {/* Right Column: Images */}
        <div className="flex gap-x-2 w-1/2">
          <div className="grid grid-cols-2 grid-rows-2 gap-4">
            <img src="/manicure.jpg" alt="Logo Main" className="w-[350px] h-[250px] object-cover rounded-lg" />
            <img src="/mainac.jpg" alt="Main AC" className="w-[350px] h-[250px] object-cover rounded-lg" />
            <img src="/mens_haircut.jpg" alt="Men's Haircut" className="w-[350px] h-[250px] object-cover rounded-lg" />
            <img src="/mainspa.jpg" alt="Main Spa" className="w-[350px] h-[250px] object-cover rounded-lg" />
          </div>
        </div>
            
            </div>
          </div>
       
  );
};

export default Browse;
