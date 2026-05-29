import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import { Routes, Route } from "react-router-dom";
import { useRef, useState } from "react";
import { AuthProvider } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import "./App.css";
import HeroSection from "./components/HeroSection";
import CategorySection from "./components/CategorySection";
import ShopSection from "./components/ShopSection";
import "@fontsource/playfair-display";
import RecommendationSection from "./components/RecommendationSection";
import WhyChoose from "./components/WhyChoose";
import Testimonials from "./components/Testimonials";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

import About from "./pages/About";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import DiseaseDetection from "./pages/DiseaseDetection";
import BedroomPlants from "./pages/BedroomPlants";
import OfficePlants from "./pages/OfficePlants";
import PetSafePlants from "./pages/PetSafePlants";
import AllCategories from "./pages/AllCategories";
import PlantCategory from "./pages/PlantCategory";
import Cart from "./pages/Cart";
import CartDrawer from "./components/CartDrawer";
import Checkout from "./pages/Checkout";
import Payment from "./pages/Payment";
import Success from "./pages/Success";
import ProtectedRoute from "./components/ProtectedRoute";
import Orders from "./pages/Orders";
import Wishlist from "./pages/Wishlist";
import { OrderProvider } from "./context/OrderContext";
import Profile from "./pages/Profile";
import MobileBottomNav from "./components/MobileBottomNav";


function HomePage({
  shopRef,
  whyChooseRef,
  scrollToSection,
  searchQuery,
}) {
  return (
    <>
      <HeroSection scrollToSection={scrollToSection} />
      <CategorySection />

      <div ref={shopRef}>
        <ShopSection searchQuery={searchQuery} />
      </div>

      <RecommendationSection />

      <div ref={whyChooseRef}>
        <WhyChoose />
      </div>

      <Testimonials />
      <Newsletter />
      <Footer />
    </>
  );
}

function App() {
  const shopRef = useRef(null);
  const whyChooseRef = useRef(null);

  // Search state moved here
  const [searchQuery, setSearchQuery] =
    useState("");

  const scrollToSection = (section) => {
    if (section === "shop") {
      shopRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    if (section === "plantCare") {
      whyChooseRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  };

  return (
    <OrderProvider>
    <AuthProvider>
    <CartProvider>
      <WishlistProvider>
        <Navbar
          scrollToSection={scrollToSection}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          shopRef={shopRef}
        />

        <CartDrawer />
        <div className="pb-20 md:pb-0">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                shopRef={shopRef}
                whyChooseRef={whyChooseRef}
                scrollToSection={scrollToSection}
                searchQuery={searchQuery}
              />
            }
          />

          <Route path="/about" element={<About />} />

          <Route
            path="/disease-detection"
            element={<DiseaseDetection />}
          />

          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="*" element={<NotFound />} />

          <Route
            path="/shop/bedroom"
            element={<BedroomPlants />}
          />

          <Route
            path="/shop/office"
            element={<OfficePlants />}
          />

          <Route
            path="/shop/pet-safe"
            element={<PetSafePlants />}
          />

          <Route
            path="/categories/:categoryName"
            element={<PlantCategory />}
          />

          <Route
            path="/all-categories"
            element={<AllCategories />}
          />

          <Route path="/cart" element={<Cart />} />

          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />

          <Route
            path="/payment"
            element={
              <ProtectedRoute>
                <Payment />
              </ProtectedRoute>
            }
          />

          <Route
            path="/success"
            element={<Success />}
          />

          <Route
            path="/orders"
            element={<Orders />}
          />

          <Route
            path="/wishlist"
            element={<Wishlist />}
          />
          <Route path="/orders" element={<Orders />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
        </div>
        <MobileBottomNav />
      </WishlistProvider>
    </CartProvider>
    </AuthProvider>
    </OrderProvider>
  );
}

export default App;