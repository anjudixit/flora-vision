import { useNavigate } from "react-router-dom";
import indoorPlant from "../assets/hero_img.jpg";
import outdoorPlant from "../assets/outdoor_plant.jpg";
import succulent from "../assets/succulents.jpg";
import flowerPlant from "../assets/flowering_plant.jpg";
import airPurify from "../assets/air_purifying.jpg";
import lowMaintenance from "../assets/low_maintenance.jpg";
import hangingPlant from "../assets/hanging_plant.jpg";

import Footer from "../components/Footer";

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

const AllCategories = () => {
  const navigate = useNavigate();

  return (
    <>
      <section className="min-h-screen bg-[#F5FFF8] px-6 py-16">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <span className="bg-[#D8F3DC] text-[#1B4332] px-4 py-2 rounded-full text-sm">
              🌿 Premium Plant Collection
            </span>

            <h1 className="text-4xl md:text-5xl font-bold text-[#1B4332] mt-5 font-playfair font-serif">
              Explore All Categories
            </h1>

            <p className="text-gray-600 mt-4 max-w-2xl mx-auto italic">
              Discover beautiful plants for
              every room, mood, and lifestyle.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 lg:grid-cols-4 gap-8">
            {categories.map((item, index) => (
              <div
                key={index}
                onClick={() => navigate(item.path)}
                className="rounded-[30px] overflow-hidden shadow-lg cursor-pointer hover:-translate-y-2 transition duration-300 group bg-white"
              >
                <div className="overflow-hidden h-72">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>

                <div className="p-5">
                  <h2 className="text-2xl font-semibold text-[#1B4332]">
                    {item.title}
                  </h2>

                  <button className="mt-4 bg-[#2F6E52] text-white px-5 py-2 rounded-full hover:bg-[#245a43] transition cursor-pointer">
                    Explore →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default AllCategories;