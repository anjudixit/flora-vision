import hero_img from "../assets/hero_img.jpg";
import { LuScanLine } from "react-icons/lu";
import { useNavigate } from "react-router-dom";

const HeroSection = ({scrollToSection}) => {
  const navigate = useNavigate();
  return (
    <div className="w-full min-h-screen flex flex-col-reverse lg:flex-row">

      {/* LEFT SECTION */}
      <div className="w-full lg:w-1/2 bg-linear-to-b from-[#1B4332] via-[#2D6A4F] to-[#40916C] px-6 sm:px-10 lg:px-14 py-12 flex flex-col justify-center">

        {/* Tag */}
        <div className="bg-white/10 text-[#D8F3DC] text-xs sm:text-sm px-4 py-2 rounded-full w-fit mb-5 mx-auto lg:mx-0">
          ✨ Premium Plant Collection 2026
        </div>

        <h1 className="text-white text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight text-center lg:text-left max-w-137.5 font-serif">
          <span className="text-white block">Bring Nature</span>
          <span className="text-[#95D5B2] block">Into Your Home</span>
        </h1>

        <p className="text-[#D8F3DC] mt-5 text-sm sm:text-base lg:text-lg leading-7 text-center lg:text-left max-w-125 font-serif italic">
          Healthy plants for every space — curated, delivered,
          and loved. Discover 500+ varieties of indoor and
          outdoor plants.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mt-8 items-center lg:items-start">

          <button className="w-full sm:w-auto bg-white text-[#1B4332] px-6 py-3 rounded-full font-medium hover:scale-105 transition cursor-pointer"
          onClick={() => scrollToSection("shop")}>
            🛍 Shop Now
          </button>

          <button className="w-full sm:w-auto border border-white text-white px-6 py-3 rounded-full font-medium hover:bg-white hover:text-[#1B4332] transition flex items-center gap-1.5 bg-white/10 cursor-pointer"
           onClick={() => navigate("/disease-detection")}>
             <LuScanLine/> Detect Plant Disease
          </button>
        </div>

        {/* Stats */}
        <div className="flex justify-center lg:justify-start gap-8 sm:gap-12 mt-10 flex-wrap">

          <div className="text-center lg:text-left">
            <h2 className="text-white text-2xl sm:text-3xl font-bold">
              500+
            </h2>
            <p className="text-[#D8F3DC] text-sm">
              Plant Varieties
            </p>
          </div>

          <div className="text-center lg:text-left">
            <h2 className="text-white text-2xl sm:text-3xl font-bold">
              25K+
            </h2>
            <p className="text-[#D8F3DC] text-sm">
              Happy Customers
            </p>
          </div>

          <div className="text-center lg:text-left">
            <h2 className="text-yellow-400 text-2xl sm:text-3xl font-bold">
              4.9★
            </h2>
            <p className="text-[#D8F3DC] text-sm">
              Average Rating
            </p>
          </div>
        </div>
      </div>

      <div className="w-full lg:w-1/2 h-75 sm:h-100 lg:h-auto overflow-hidden">
        <img
          src={hero_img}
          alt="plant"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

export default HeroSection;