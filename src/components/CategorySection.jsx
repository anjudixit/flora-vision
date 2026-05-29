import indoorPlant from "../assets/hero_img.jpg";
import outdoorPlant from "../assets/outdoor_plant.jpg";
import succulent from "../assets/succulents.jpg";
import flowerPlant from "../assets/flowering_plant.jpg";
import airPurify from "../assets/air_purifying.jpg";
import lowMaintenance from "../assets/low_maintenance.jpg";
import hangingPlant from "../assets/hanging_plant.jpg";

import { useNavigate } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

const categories = [
  {
    title: "Indoor Plants",
    image: indoorPlant,
    path: "/categories/indoor-plants",
  },
  {
    title: "Outdoor Plants",
    image: outdoorPlant,
    path: "/categories/outdoor-plants",
  },
  {
    title: "Succulents",
    image: succulent,
    path: "/categories/succulents",
  },
  {
    title: "Flowering Plants",
    image: flowerPlant,
    path: "/categories/flowering-plants",
  },
  {
    title: "Air Purifying",
    image: airPurify,
    path: "/categories/air-purifying",
  },
  {
    title: "Low Maintenance",
    image: lowMaintenance,
    path: "/categories/low-maintenance",
  },
  {
    title: "Hanging Plants",
    image: hangingPlant,
    path: "/categories/hanging-plants",
  },
];

const CategorySection = () => {
  const navigate = useNavigate();

  return (
    <section className="w-full bg-[#F8F8F8] py-16 px-5 sm:px-10 lg:px-14">

      {/* Header */}
      <div className="flex items-center justify-between mb-10 flex-wrap gap-4">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1B4332] font-playfair">
            Shop by Category
          </h2>

          <p className="text-gray-500 mt-2 italic">
            Find the perfect plant for every corner of your space
          </p>
        </div>

        <button
          onClick={() => navigate("/all-categories")}
          className="hidden sm:flex items-center gap-2 border border-[#2D6A4F] text-[#2D6A4F] px-5 py-3 rounded-full hover:bg-[#2D6A4F] hover:text-white transition duration-300 cursor-pointer"
        >
          View All
          <FiArrowRight />
        </button>
      </div>

      {/* Categories */}
      <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-2">

        {categories.map((item, index) => (
          <div
            key={index}
            onClick={() => navigate(item.path)}
            className="min-w-45 h-55 rounded-[30px] overflow-hidden relative cursor-pointer shrink-0 group shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />

            {/* Content */}
            <div className="absolute bottom-5 left-5 right-5">
              <h3 className="text-white font-semibold text-lg">
                {item.title}
              </h3>

              <div className="flex items-center gap-2 text-[#95D5B2] mt-2 opacity-0 group-hover:opacity-100 transition duration-300">
                <span className="text-sm">
                  Explore Collection
                </span>

                <FiArrowRight className="group-hover:translate-x-1 transition" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile View All */}
      <button
        onClick={() => navigate("/all-categories")}
        className="sm:hidden mt-8 border border-[#2D6A4F] text-[#2D6A4F] px-5 py-3 rounded-full w-full hover:bg-[#2D6A4F] hover:text-white transition cursor-pointer"
      >
        View All →
      </button>
    </section>
  );
};

export default CategorySection;