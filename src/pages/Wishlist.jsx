import { FiTrash2 } from "react-icons/fi";
import ProductCard from "../components/ProductCard";
import { useWishlist } from "../context/WishlistContext";

const Wishlist = () => {
  const { wishlist, removeFromWishlist } =
    useWishlist();

  return (
    <div className="min-h-screen bg-[#F8F9FA] px-6 py-10">
      <h1 className="text-3xl font-bold text-[#1B4332] mb-6">
        My Wishlist ❤️
      </h1>

      {wishlist.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-20">
          <h2 className="text-2xl font-semibold text-gray-600">
            Your wishlist is empty
          </h2>

          <p className="text-gray-400 mt-2">
            Add your favorite plants here 🌿
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {wishlist.map((plant, index) => (
            <div key={index} className="flex flex-col">
              <ProductCard {...plant} />

              {/* Remove Button */}
              <button
                onClick={() =>
                  removeFromWishlist(plant.id)
                }
                className="mt-3 w-full border border-red-200 text-red-500 py-2 rounded-2xl hover:bg-red-50 transition flex items-center justify-center gap-2 font-medium cursor-pointer"
              >
                <FiTrash2 size={18} />
                Remove from Wishlist
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;