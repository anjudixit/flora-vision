import { FiHeart, FiShield, FiTrendingUp} from "react-icons/fi";
import { FaLeaf } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const features = [
  {
    icon: <FiHeart />,
    title: "Healthy Plants",
    description:
      "Every plant is handpicked, quality checked, and delivered with love.",
  },
  {
    icon: <FiShield />,
    title: "AI Disease Detection",
    description:
      "Smart plant disease identification to keep your plants thriving.",
  },
  {
    icon: <FiTrendingUp />,
    title: "Expert Care Tips",
    description:
      "Grow healthier plants with weekly care guides and expert insights.",
  },
];

const stats = [
  {
    number: "25K+",
    label: "Happy Customers",
  },
  {
    number: "50K+",
    label: "Plants Delivered",
  },
  {
    number: "500+",
    label: "Cities Covered",
  },
  {
    number: "98%",
    label: "Customer Satisfaction",
  },
];

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#F8FBF8] min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-linear-to-br from-[#1B4332] via-[#2F6E52] to-[#3C8A66] text-white py-24 px-6 lg:px-20">
        <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#95D5B2]/20 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center text-4xl">
              <FaLeaf />
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold font-playfair leading-tight font-serif">
            Bringing Nature Closer To You 🌿
          </h1>

          <p className="text-[#D7EFE2] mt-6 text-lg max-w-3xl mx-auto leading-relaxed italic">
            Flora Vision is more than just a plant store — we help people
            build greener, healthier spaces with premium plants, expert
            guidance, and AI-powered disease detection.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 px-6 lg:px-20">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
          {/* Left */}
          <div>
            <span className="bg-[#D8F3DC] text-[#2F6E52] px-4 py-2 rounded-full text-sm font-medium">
              Our Story
            </span>

            <h2 className="text-4xl font-bold text-[#1B4332] mt-6 font-playfair">
              We Believe Every Home Deserves Green Happiness
            </h2>

            <p className="text-[#5F7A6E] mt-6 leading-relaxed text-lg">
              Flora Vision started with one mission — to make plant care
              simple, beautiful, and accessible to everyone.
            </p>

            <p className="text-[#5F7A6E] mt-4 leading-relaxed text-lg">
              We noticed people loved plants but struggled with choosing,
              maintaining, and identifying plant diseases. So we built
              Flora Vision — combining premium indoor plants, expert care
              tips, and AI-powered solutions.
            </p>
          </div>

          {/* Right Card */}
          <div className="bg-white rounded-[40px] shadow-xl p-10 border border-[#E6EFE8]">
            <h3 className="text-2xl font-semibold text-[#1B4332]">
              Why Flora Vision?
            </h3>

            <div className="space-y-6 mt-8">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-[#D8F3DC] flex items-center justify-center text-[#2F6E52] text-2xl shrink-0">
                    {feature.icon}
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#1B4332] text-lg">
                      {feature.title}
                    </h4>

                    <p className="text-[#6B8E7E] mt-1">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="px-6 lg:px-20 py-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-[35px] p-10 shadow-lg border border-[#E6EFE8] hover:-translate-y-2 transition duration-300">
            <h3 className="text-3xl font-bold text-[#1B4332]">
              Our Mission
            </h3>

            <p className="text-[#5F7A6E] mt-5 text-lg leading-relaxed">
              To inspire people to live greener lives by making plant
              ownership easier, smarter, and more enjoyable.
            </p>
          </div>

          <div className="bg-linear-to-br from-[#2F6E52] to-[#3C8A66] rounded-[35px] p-10 text-white shadow-lg hover:-translate-y-2 transition duration-300">
            <h3 className="text-3xl font-bold">
              Our Vision
            </h3>

            <p className="text-[#D7EFE2] mt-5 text-lg leading-relaxed">
              To become India’s most trusted plant ecosystem by blending
              technology, sustainability, and plant wellness together.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-6 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-[30px] p-8 text-center shadow-md border border-[#E6EFE8] hover:shadow-xl transition"
              >
                <h3 className="text-4xl font-bold text-[#2F6E52]">
                  {item.number}
                </h3>

                <p className="text-[#6B8E7E] mt-2">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 lg:px-20 pb-24">
        <div className="max-w-6xl mx-auto rounded-[40px] bg-linear-to-r from-[#1B4332] to-[#2F6E52] text-white py-16 px-8 text-center shadow-xl">
          <h2 className="text-4xl font-bold font-playfair">
            Join The Flora Vision Family 🌿
          </h2>

          <p className="text-[#D7EFE2] mt-4 max-w-2xl mx-auto">
            Discover premium plants, expert guidance, and smarter ways to
            care for your green friends.
          </p>

          <button className="mt-8 bg-white text-[#1B4332] px-8 py-4 rounded-full font-semibold hover:scale-105 transition duration-300 shadow-md cursor-pointer"
          onClick={()=> navigate("/all-categories")}>
            Explore Plants
          </button>
        </div>
      </section>
    </div>
  );
};

export default About;