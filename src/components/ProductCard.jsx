import { FiHeart, FiShoppingCart, FiStar } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useNavigate } from "react-router-dom";

const ProductCard = ({
  id,
  image,
  title,
  description,
  price,
  oldPrice,
  category,
  rating,
  reviews,
  discount,
}) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const navigate = useNavigate();

  const product = {
    id:
      id ||
      `${category || "plant"}-${title}`
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, ""),

    title,
    name: title,
    image,
    description,
    price,
    oldPrice,
    category,
    rating,
    reviews,
    discount,
  };

  const liked = isInWishlist(product.id);

  return (
    <div className="bg-white rounded-3xl shadow-sm overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-[#F1F1F1] h-fit self-start">

      <div className="relative h-60 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover scale-105 hover:scale-110 transition duration-500"
        />

        {/* Wishlist */}
        <button
          onClick={() => toggleWishlist(product)}
          className="absolute top-3 left-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center"
        >
          {liked ? (
            <FaHeart size={16} className="text-red-500" />
          ) : (
            <FiHeart size={16} />
          )}
        </button>

        <span className="absolute top-3 right-3 bg-[#FF7B54] text-white text-xs px-2 py-1 rounded-full">
          {discount}
        </span>
      </div>

      <div className="p-3">

        <span className="bg-[#D8F3DC] text-[#2F6E52] text-xs px-2 py-1 rounded-full">
          {category}
        </span>

        <h3 className="text-lg font-semibold mt-2">{title}</h3>

        <p className="text-gray-500 text-sm italic">{description}</p>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-2">
          <FiStar className="text-yellow-500 fill-yellow-400" />
          <span>{rating}</span>
          <span className="text-xs text-gray-400">({reviews})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mt-2">
          <span className="text-xl font-bold text-[#2F6E52]">₹{price}</span>
          {oldPrice && (
            <span className="line-through text-gray-400 text-sm">
              ₹{oldPrice}
            </span>
          )}
        </div>

        {/* Buttons */}
        <div className="flex gap-2 mt-3">

          <button
            className="flex-1 bg-[#D8F3DC] text-[#2F6E52] py-2 rounded-xl flex items-center justify-center gap-2"
            onClick={() => addToCart(product)}
          >
            <FiShoppingCart />
            Add to Cart
          </button>

          <button
            className="flex-1 bg-[#2F6E52] text-white py-2 rounded-xl"
            onClick={() => {
              addToCart(product);
              navigate("/checkout");
            }}
          >
            Buy Now
          </button>

        </div>

      </div>
    </div>
  );
};

export default ProductCard;
