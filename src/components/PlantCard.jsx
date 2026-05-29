import { FiShoppingCart } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";

const PlantCard = ({ plant }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      ...plant,
      price: Number(plant.price), // fix here
    });

    toast.success(
      `${plant.title} added to cart 🌿`
    );
  };

  return (
    <div className="bg-white rounded-[30px] overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-2 transition duration-300 group">
      
      {/* Image */}
      <div className="overflow-hidden h-72">
        <img
          src={plant.image}
          alt={plant.title}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex justify-between items-center">
          <h3 className="text-2xl font-semibold text-[#1B4332]">
            {plant.title}
          </h3>

          <span className="flex items-center gap-1 text-yellow-500 font-medium">
            <FaStar />
            {plant.rating}
          </span>
        </div>

        <p className="text-gray-500 mt-3 italic">
          {plant.description}
        </p>

        <div className="flex items-center justify-between mt-5">
          <span className="text-2xl font-bold text-[#2F6E52]">
            ₹{plant.price}
          </span>

          <button
            onClick={handleAddToCart}
            className="bg-[#2F6E52] text-white px-5 py-2 rounded-full hover:bg-[#245a43] transition flex items-center gap-2 cursor-pointer"
          >
            <FiShoppingCart />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlantCard;