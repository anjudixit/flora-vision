import snakePlant from "../assets/snake_plant.jpg";
import hangingPlant from "../assets/hanging_plant.jpg";
import lavender from "../assets/lavender_plant.jpg";
import peaceLily from "../assets/peace_lily.jpg";
import spiderPlant from "../assets/spider_plant.jpg";
import pothos from "../assets/golden_pothos.jpg";
import Footer from "../components/Footer";
import PlantCard from "../components/PlantCard";

const bedroomPlants = [
  {
    title: "Snake Plant",
    price: 499,
    rating: 4.8,
    image: snakePlant,
    description:
      "Improves air quality & sleep",
    category: "Indoor",
    maintenance: "Low Care",
  },
  {
    title: "Lavender",
    price: 699,
    rating: 4.9,
    image: lavender,
    description:
      "Calming fragrance for better sleep",
    category: "Bedroom",
    maintenance: "Medium Care",
  },
  {
    title: "Peace Lily",
    price: 599,
    rating: 4.7,
    image: peaceLily,
    description:
      "Purifies indoor air",
    category: "Indoor",
    maintenance: "Medium Care",
  },
  {
    title: "Spider Plant",
    price: 449,
    rating: 4.6,
    image: spiderPlant,
    description:
      "Easy to maintain",
    category: "Indoor",
    maintenance: "Low Care",
  },
  {
    title: "Pothos",
    price: 399,
    rating: 4.7,
    image: pothos,
    description:
      "Low maintenance bedroom plant",
    category: "Hanging",
    maintenance: "Low Care",
  },
  {
    title: "Hanging Plant",
    price: 549,
    rating: 4.8,
    image: hangingPlant,
    description:
      "Natural air purifier",
    category: "Indoor",
    maintenance: "Medium Care",
  },
];

const BedroomPlants = () => {
  return (
    <>
      <section className="min-h-screen bg-[#F5FFF8] px-6 py-16">
        <div className="max-w-7xl mx-auto">

          {/* Heading */}
          <div className="text-center mb-14">
            <span className="bg-[#D8F3DC] text-[#1B4332] px-4 py-2 rounded-full text-sm">
              🌙 Best Bedroom Collection
            </span>

            <h1 className="text-4xl md:text-5xl font-bold text-[#1B4332] font-playfair mt-5">
              Bedroom Plants
            </h1>

            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Create a peaceful and healthy
              sleeping environment with our
              hand-picked bedroom plants.
            </p>
          </div>

          {/* Plant Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {bedroomPlants.map((plant, index) => (
              <PlantCard
                key={index}
                plant={plant}
              />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default BedroomPlants;