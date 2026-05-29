import { FiHeart, FiTruck, FiShield, FiRefreshCw } from "react-icons/fi";

const features = [
  {
    icon: <FiHeart />,
    title: "Healthy Plants",
    description:
      "Every plant is certified healthy and disease-free before shipping",
  },
  {
    icon: <FiTruck />,
    title: "Fast Delivery",
    description:
      "Next-day delivery available across 500+ cities nationwide",
    active: true,
  },
  {
    icon: <FiShield />,
    title: "Disease-Free Guarantee",
    description:
      "30-day guarantee replacement or full refund if diseased",
  },
  {
    icon: <FiRefreshCw />,
    title: "Easy Returns",
    description:
      "Hassle-free 7-day return policy — no questions asked",
  },
];

const WhyChoose = () => {
  return (
    <section id="why-choose" className="bg-[#F8FBF8] py-20 px-6 lg:px-20">
      {/* Heading */}
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-5xl font-bold text-[#1B4332] font-playfair">
          Why Choose Flora Vision?
        </h2>

        <p className="text-[#6B8E7E] mt-3 text-sm md:text-base">
          We’re committed to bringing you the healthiest, happiest plants
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <div
            key={index}
            className={`rounded-3xl p-8 text-center border transition-all duration-300 hover:-translate-y-2 hover:shadow-xl cursor-pointer group
              
              ${
                feature.active
                  ? "bg-linear-to-br from-[#2F6E52] to-[#3C8A66] text-white border-transparent shadow-lg"
                  : "bg-white border-[#E6EFE8] hover:border-[#B7D6C2]"
              }
            `}
          >
            {/* Icon */}
            <div
              className={`w-14 h-14 rounded-full mx-auto flex items-center justify-center text-2xl transition-all duration-300
                
                ${
                  feature.active
                    ? "bg-white/20 text-white"
                    : "bg-[#D8F3DC] text-[#2F6E52] group-hover:scale-110"
                }
              `}
            >
              {feature.icon}
            </div>

            {/* Title */}
            <h3
              className={`font-semibold text-lg mt-5 ${
                feature.active ? "text-white" : "text-[#1B4332]"
              }`}
            >
              {feature.title}
            </h3>

            {/* Description */}
            <p
              className={`text-sm mt-3 leading-relaxed italic ${
                feature.active
                  ? "text-[#E9F7EF]"
                  : "text-[#7A9085]"
              }`}
            >
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChoose;