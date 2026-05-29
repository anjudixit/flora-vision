import { useNavigate } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";
import { Link } from "react-router-dom";

const Success = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F5FFF8] flex items-center justify-center px-4">

      <div className="bg-white shadow-xl rounded-[30px] p-10 max-w-lg w-full text-center border border-green-100">

        {/* ICON */}
        <div className="flex justify-center mb-6">
          <div className="bg-green-100 p-5 rounded-full">
            <FaCheckCircle className="text-green-600 text-6xl" />
          </div>
        </div>

        {/* TITLE */}
        <h1 className="text-4xl font-bold text-[#1B4332] mb-4">
          Payment Successful 🎉
        </h1>

        {/* TEXT */}
        <p className="text-gray-600 text-lg leading-relaxed">
          Thank you for shopping with{" "}
          <span className="font-semibold text-[#2F6E52]">
            Flora Vision
          </span>
          . Your order has been placed successfully 🌿
        </p>

        <p className="text-gray-500 mt-3">
          We appreciate your trust and hope your plants bring freshness to your home.
        </p>

        {/* ACTION BUTTONS */}
        <div className="flex flex-col gap-3 mt-8">

          {/* VIEW ORDERS BUTTON */}
          <Link
            to="/orders"
            className="w-full border-2 border-[#2F6E52] text-[#2F6E52] py-3 rounded-full font-medium hover:bg-[#2F6E52] hover:text-white transition duration-300"
          >
            View My Orders
          </Link>

          {/* CONTINUE SHOPPING */}
          <button
            onClick={() => navigate("/")}
            className="w-full bg-[#2F6E52] text-white px-8 py-3 rounded-full hover:bg-[#245a43] transition duration-300 cursor-pointer font-medium shadow-md"
          >
            Continue Shopping
          </button>

        </div>

      </div>
    </div>
  );
};

export default Success;