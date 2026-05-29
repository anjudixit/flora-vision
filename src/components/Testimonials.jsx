import { FiStar, FiCheckCircle } from "react-icons/fi";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Verified Buyer",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200",
    review:
      "Absolutely love my Snake Plant! It arrived perfectly packed and so healthy. Flora Vision’s packaging is top-notch and the plant is thriving beautifully.",
    plant: "Snake Plant",
  },
  {
    name: "Rahul Mehta",
    role: "Verified Buyer",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200",
    review:
      "The Monstera was surprisingly huge for its price. Delivery was fast and the pest-detection feature is genuinely useful. Highly recommended!",
    plant: "Monstera Deliciosa",
  },
  {
    name: "Anjali Gupta",
    role: "Verified Buyer",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200",
    review:
      "Ordered multiple indoor plants for my apartment and every one arrived in amazing condition. Will definitely order again!",
    plant: "Aloe Vera + ZZ Plant",
  },
];

const Testimonials = () => {
  return (
    <section className="bg-[#F8FBF8] py-12 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-8 mb-12">
          {/* Heading */}
          <div>
            <h2 className="text-3xl md:text-5xl font-bold text-[#1B4332] font-playfair">
              What Our Customers Say
            </h2>

            <p className="text-[#6B8E7E] mt-3 text-sm md:text-base">
              Trusted by 25,000+ plant lovers across India 🌿
            </p>
          </div>

          {/* Rating Card */}
          <div className="bg-white rounded-3xl px-8 py-6 shadow-md border border-[#E8EFEA] min-w-45 text-center hover:shadow-xl transition duration-300">
            <h3 className="text-4xl font-bold text-[#1B4332]">
              4.9
            </h3>

            <div className="flex justify-center text-[#F4B400] mt-2">
              {[...Array(5)].map((_, i) => (
                <FiStar
                  key={i}
                  className={i < 4 ? "fill-current" : ""}
                />
              ))}
            </div>

            <p className="text-[#7A9085] text-sm mt-2">
              Based on 6,500+ reviews
            </p>
          </div>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-[28px] p-6 border border-[#E8EFEA] shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              {/* Top */}
              <div className="flex items-start justify-between">
                <div className="flex gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-[#D8F3DC]"
                  />

                  <div>
                    <h3 className="font-semibold text-[#1B4332] text-lg">
                      {item.name}
                    </h3>

                    <p className="text-sm text-[#6B8E7E]">
                      {item.role}
                    </p>
                  </div>
                </div>

                {/* Stars */}
                <div className="flex text-[#F4B400]">
                  {[...Array(5)].map((_, i) => (
                    <FiStar
                      key={i}
                      className="fill-current text-sm"
                    />
                  ))}
                </div>
              </div>

              {/* Review */}
              <p className="text-[#5F7A6E] text-sm leading-relaxed mt-5 italic">
                “{item.review}”
              </p>

              {/* Purchased */}
              <div className="flex items-center gap-2 mt-5 text-sm text-[#2F6E52] bg-[#F3FBF5] w-fit px-3 py-2 rounded-full">
                <FiCheckCircle />
                Purchased: {item.plant}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;