import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import plantLogo from "../assets/plant.png";
import {
  FiSearch,
  FiHeart,
  FiShoppingCart,
  FiMenu,
  FiX,
} from "react-icons/fi";
import { FaRegUser } from "react-icons/fa";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useAuth } from "../context/AuthContext";

const Navbar = ({
  scrollToSection,
  searchQuery,
  setSearchQuery,
  shopRef,
}) => {
  const { cartCount, openCart } = useCart();
  const { wishlist } = useWishlist();
  const { user, logout } = useAuth();

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("Home");

  const location = useLocation();
  const navigate = useNavigate();

  // Active route
  useEffect(() => {
    if (location.pathname === "/") {
      setActiveNav("Home");
    } else if (location.pathname === "/about") {
      setActiveNav("About");
    } else if (
      location.pathname === "/disease-detection"
    ) {
      setActiveNav("Disease Detection");
    } else if (
      location.pathname === "/wishlist"
    ) {
      setActiveNav("Wishlist");
    } else if (
      location.pathname === "/profile"
    ) {
      setActiveNav("Profile");
    }
  }, [location.pathname]);

  // Navigation links
  const links = [
    { label: "Home", to: "/" },
    { label: "Shop Plants", section: "shop" },
    {
      label: "Disease Detection",
      to: "/disease-detection",
    },
    {
      label: "Plant Care",
      section: "plantCare",
    },
    { label: "About", to: "/about" },
  ];

  // Search Handler
  const handleSearch = () => {
    if (!searchQuery?.trim()) return;

    if (location.pathname !== "/") {
      navigate("/");

      setTimeout(() => {
        shopRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 200);
    } else {
      shopRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setActiveNav("Shop Plants");
    setMenuOpen(false);
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="w-full h-17.5 sticky top-0 z-50 bg-white shadow-md px-4 md:px-6 lg:px-8 flex items-center justify-between">

        {/* LOGO */}
        <div
          className="flex items-center cursor-pointer"
          onClick={() => navigate("/")}
        >
          <img
            src={plantLogo}
            alt="logo"
            className="w-8 h-8"
          />

          <p className="text-[#2F6E52] font-bold text-xl ml-2">
            FloraVision
          </p>
        </div>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex flex-1 justify-center">
          <div className="flex items-center gap-5 lg:gap-8 text-gray-700 font-medium">

            {links.map((item) =>
              item.section ? (
                <button
                  key={item.label}
                  onClick={() => {
                    setActiveNav(
                      item.label
                    );

                    if (
                      location.pathname !==
                      "/"
                    ) {
                      navigate("/");

                      setTimeout(() => {
                        scrollToSection(
                          item.section
                        );
                      }, 100);
                    } else {
                      scrollToSection(
                        item.section
                      );
                    }
                  }}
                  className="relative hover:text-[#1a5037] transition"
                >
                  {item.label}

                  <span
                    className={`absolute left-0 -bottom-1 h-0.5 bg-[#2F6E52] transition-all duration-300 ${activeNav ===
                        item.label
                        ? "w-full"
                        : "w-0"
                      }`}
                  />
                </button>
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() =>
                    setActiveNav(
                      item.label
                    )
                  }
                  className="relative hover:text-[#1a5037] transition"
                >
                  {item.label}

                  <span
                    className={`absolute left-0 -bottom-1 h-0.5 bg-[#2F6E52] transition-all duration-300 ${activeNav ===
                        item.label
                        ? "w-full"
                        : "w-0"
                      }`}
                  />
                </Link>
              )
            )}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="hidden md:flex items-center gap-3">

          {/* SEARCH */}
          <div className="hidden lg:block relative bg-gray-100 rounded-2xl">
            <button
              onClick={handleSearch}
              className="absolute left-3 top-2.5 text-gray-400"
            >
              <FiSearch />
            </button>

            <input
              type="text"
              placeholder="Search Plants..."
              value={searchQuery}
              onChange={(e) =>
                setSearchQuery(
                  e.target.value
                )
              }
              onKeyDown={(e) =>
                e.key === "Enter" &&
                handleSearch()
              }
              className="pl-10 pr-3 py-2 rounded-2xl bg-gray-100 outline-none w-48 text-sm"
            />
          </div>

          {/* WISHLIST */}
          <button
            onClick={() =>
              navigate("/wishlist")
            }
            className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center relative"
          >
            <FiHeart
              className={
                wishlist.length > 0
                  ? "text-red-500 fill-red-500"
                  : "text-gray-700"
              }
            />

            {wishlist.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* CART */}
          <button
            onClick={openCart}
            className="w-10 h-10 rounded-full bg-[#2F6E52] text-white flex items-center justify-center relative"
          >
            <FiShoppingCart />

            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {/* AUTH */}
          {!user ? (
            <Link
              to="/login"
              className="bg-[#2F6E52] text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-[#1B4332]"
            >
              <FaRegUser />
              Sign In
            </Link>
          ) : (
            <div className="flex items-center gap-3">
              <button
                onClick={() =>
                  navigate("/profile")
                }
                className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-xl"
              >
                <FaRegUser />
                {user.name}
              </button>

              <button
                onClick={logout}
                className="text-red-500 font-semibold text-sm"
              >
                Logout
              </button>
            </div>
          )}
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() =>
            setMenuOpen(!menuOpen)
          }
          className="md:hidden text-2xl text-[#2F6E52]"
        >
          {menuOpen ? (
            <FiX />
          ) : (
            <FiMenu />
          )}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div
          className="md:hidden fixed inset-0 z-999 bg-black/40 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        >
          {/* Menu Card */}
          <div
            className="fixed bottom-20 left-4 right-4 bg-white rounded-[28px] shadow-2xl p-5 animate-slideUp"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-lg font-bold text-[#2F6E52]">
                Menu
              </h2>

              <button
                onClick={() => setMenuOpen(false)}
                className="text-2xl text-gray-500"
              >
                <FiX />
              </button>
            </div>

            {/* Search */}
            <div className="relative bg-gray-100 rounded-2xl mb-4">
              <button
                onClick={handleSearch}
                className="absolute left-3 top-3 text-gray-400"
              >
                <FiSearch />
              </button>

              <input
                type="text"
                placeholder="Search Plants..."
                value={searchQuery}
                onChange={(e) =>
                  setSearchQuery(e.target.value)
                }
                onKeyDown={(e) =>
                  e.key === "Enter" &&
                  handleSearch()
                }
                className="w-full bg-transparent pl-10 pr-4 py-3 outline-none rounded-2xl"
              />
            </div>

            {/* Links */}
            <div className="flex flex-col gap-2 mb-5">
              {links.map((item) =>
                item.section ? (
                  <button
                    key={item.label}
                    onClick={() => {
                      setMenuOpen(false);

                      if (location.pathname !== "/") {
                        navigate("/");

                        setTimeout(() => {
                          scrollToSection(
                            item.section
                          );
                        }, 200);
                      } else {
                        scrollToSection(
                          item.section
                        );
                      }
                    }}
                    className="text-left px-4 py-3 rounded-xl hover:bg-[#F3FFF6] text-[#1B4332] font-medium"
                  >
                    {item.label}
                  </button>
                ) : (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={() =>
                      setMenuOpen(false)
                    }
                    className="px-4 py-3 rounded-xl hover:bg-[#F3FFF6] text-[#1B4332] font-medium"
                  >
                    {item.label}
                  </Link>
                )
              )}
            </div>

            {/* Wishlist + Cart */}
            <div className="flex gap-3 mb-5">
              <button
                onClick={() => {
                  navigate("/wishlist");
                  setMenuOpen(false);
                }}
                className="flex-1 bg-gray-100 py-3 rounded-xl font-medium"
              >
                Wishlist ({wishlist.length})
              </button>

              <button
                onClick={() => {
                  openCart();
                  setMenuOpen(false);
                }}
                className="flex-1 bg-[#2F6E52] text-white py-3 rounded-xl font-medium"
              >
                Cart ({cartCount})
              </button>
            </div>

            {/* Auth */}
            {!user ? (
              <Link
                to="/login"
                onClick={() =>
                  setMenuOpen(false)
                }
                className="block bg-[#2F6E52] text-white text-center py-3 rounded-xl font-medium"
              >
                Sign In
              </Link>
            ) : (
              <div className="space-y-3">
                <button
                  onClick={() => {
                    navigate("/profile");
                    setMenuOpen(false);
                  }}
                  className="w-full bg-gray-100 py-3 rounded-xl font-medium"
                >
                  {user.name}
                </button>

                <button
                  onClick={() => {
                    logout();
                    setMenuOpen(false);
                  }}
                  className="w-full text-red-500 font-semibold py-2"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;