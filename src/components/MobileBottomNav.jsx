import { Link, useLocation } from "react-router-dom";
import {
  FiHome,
  FiHeart,
  FiUser,
  FiPackage,
  FiShoppingCart,
} from "react-icons/fi";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const MobileBottomNav = () => {
  const location = useLocation();

  const { cartCount, openCart } = useCart();
  const { wishlist } = useWishlist();

  const navItems = [
    {
      label: "Home",
      icon: <FiHome size={22} />,
      path: "/",
    },
    {
      label: "Wishlist",
      icon: <FiHeart size={22} />,
      path: "/wishlist",
      badge: wishlist.length,
    },
    {
      label: "Orders",
      icon: <FiPackage size={22} />,
      path: "/orders",
    },
    {
      label: "Profile",
      icon: <FiUser size={22} />,
      path: "/profile",
    },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 w-full bg-white border-t shadow-lg z-50">

      <div className="flex justify-around items-center py-3">

        {/* Normal Nav Items */}
        {navItems.map((item) => (
          <Link
            key={item.label}
            to={item.path}
            className={`relative flex flex-col items-center text-xs ${
              location.pathname === item.path
                ? "text-[#2F6E52]"
                : "text-gray-500"
            }`}
          >
            {item.icon}

            {item.badge > 0 && (
              <span className="absolute -top-1 right-0 bg-red-500 text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center">
                {item.badge}
              </span>
            )}

            <span className="mt-1">
              {item.label}
            </span>
          </Link>
        ))}

        {/* Cart Button */}
        <button
          onClick={openCart}
          className="relative flex flex-col items-center text-xs text-gray-500"
        >
          <FiShoppingCart size={22} />

          {cartCount > 0 && (
            <span className="absolute -top-1 right-0 bg-red-500 text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center">
              {cartCount}
            </span>
          )}

          <span className="mt-1">
            Cart
          </span>
        </button>

      </div>
    </div>
  );
};

export default MobileBottomNav;