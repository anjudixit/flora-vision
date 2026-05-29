import bedroomPlant from "../assets/bedroom.jpg";
import officePlant from "../assets/office.jpg";
import petPlant from "../assets/pet-safe.jpg";
import { FaRegMoon } from "react-icons/fa";
import { IoBagHandleOutline } from "react-icons/io5";
import { AiOutlineSafety } from "react-icons/ai";
import { FiArrowRight } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const recommendations = [
  {
    title: "Best plants for bedroom",
    description:
      "Improve sleep quality with these calming bedroom companions",
    tag: "Bedrooms",
    icon: <FaRegMoon />,
    image: bedroomPlant,
    category: "bedroom",
  },
  {
    title: "Low maintenance office plants",
    description:
      "Boost productivity and air quality in your workspace",
    tag: "Office",
    icon: <IoBagHandleOutline />,
    image: officePlant,
    category: "office",
  },
  {
    title: "Pet-friendly plant collection",
    description:
      "Non-toxic plants safe for your beloved furry friends",
    tag: "Pet-Safe",
    icon: <AiOutlineSafety />,
    image: petPlant,
    category: "pet-safe",
  },
];

const RecommendationSection = () => {
  const navigate = useNavigate();

  const handleExplore = (category) => {
    navigate(`/shop/${category}`);
  };

  return (
    <section className="bg-[#1B4332] py-20 px-5 sm:px-10 lg:px-14">
      {/* Heading */}
      <div className="flex flex-col items-center text-center mb-14">
        <span className="bg-[#D8F3DC]/10 text-[#e4ad49] px-5 py-2 rounded-full text-sm mb-4 border border-[#D8F3DC]/10">
          ✨ AI-Powered Recommendations
        </span>

        <h2 className="text-white text-3xl sm:text-5xl font-playfair font-bold">
          Recommended For You
        </h2>

        <p className="text-[#A8D5BA] mt-4 max-w-xl italic opacity-80 text-lg">
          Curated based on your browsing
          history and preferences
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {recommendations.map((item, index) => (
          <div
            key={index}
            onClick={() =>
              handleExplore(item.category)
            }
            className="group relative bg-[#245B48]/80 backdrop-blur-xl border border-white/10 rounded-4xl overflow-hidden cursor-pointer transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_0_30px_rgba(82,183,136,0.25)]"
          >
            {/* Image */}
            <div className="relative h-60 overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition duration-500"></div>

              {/* Floating Tag */}
              <span className="absolute top-4 left-4 bg-white/10 backdrop-blur-md text-[#D8F3DC] px-4 py-2 rounded-full text-xs inline-flex items-center gap-2 border border-white/10">
                {item.icon}
                {item.tag}
              </span>
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-white text-2xl font-semibold font-playfair">
                {item.title}
              </h3>

              <p className="text-[#B7DCC8] opacity-75 mt-3 leading-7 italic">
                {item.description}
              </p>

              {/* Explore Button */}
              <button className="mt-6 flex items-center gap-2 text-[#95D5B2] font-semibold group-hover:text-white transition">
                Explore Collection

                <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-2" />
              </button>
            </div>

            {/* Glow Effect */}
            <div className="absolute inset-0 rounded-4xl border border-transparent group-hover:border-[#52B788]/20 transition duration-500"></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RecommendationSection;