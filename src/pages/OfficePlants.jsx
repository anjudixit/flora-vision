import zzPlant from "../assets/zz_plant.jpg";
import snakePlant from "../assets/snake_plant.jpg";
import pothos from "../assets/golden_pothos.jpg";
import peaceLily from "../assets/peace_lily.jpg";
import rubberPlant from "../assets/rubber_plant.jpg";
import bambooPalm from "../assets/bamboo_palm.jpg";
import Footer from "../components/Footer";
import PlantCard from "../components/PlantCard";

const officePlants = [
  {
    title: "ZZ Plant",
    price: 599,
    rating: 4.9,
    image: zzPlant,
    description:
      "Low maintenance & office-friendly",
    category: "Office",
    maintenance: "Low Care",
  },
  {
    title: "Snake Plant",
    price: 499,
    rating: 4.8,
    image: snakePlant,
    description:
      "Purifies office air naturally",
    category: "Office",
    maintenance: "Low Care",
  },
  {
    title: "Peace Lily",
    price: 699,
    rating: 4.7,
    image: peaceLily,
    description:
      "Boosts focus & air quality",
    category: "Office",
    maintenance: "Medium Care",
  },
  {
    title: "Pothos",
    price: 449,
    rating: 4.8,
    image: pothos,
    description:
      "Perfect desk companion",
    category: "Office",
    maintenance: "Low Care",
  },
  {
    title: "Rubber Plant",
    price: 749,
    rating: 4.7,
    image: rubberPlant,
    description:
      "Modern aesthetic workspace plant",
    category: "Office",
    maintenance: "Medium Care",
  },
  {
    title: "Bamboo Palm",
    price: 899,
    rating: 4.9,
    image: bambooPalm,
    description:
      "Reduces indoor toxins",
    category: "Office",
    maintenance: "Medium Care",
  },
];

const OfficePlants = () => {
  return (
    <>
      <section className="min-h-screen bg-[#F5FFF8] px-6 py-16">
        <div className="max-w-7xl mx-auto">

          {/* Heading */}
          <div className="text-center mb-14">
            <span className="bg-[#D8F3DC] text-[#1B4332] px-4 py-2 rounded-full text-sm">
              💼 Best Office Collection
            </span>

            <h1 className="text-4xl md:text-5xl font-bold text-[#1B4332] font-playfair mt-5">
              Office Plants
            </h1>

            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Boost productivity and improve
              workspace air quality with our
              premium office plants.
            </p>
          </div>

          {/* Plant Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {officePlants.map((plant, index) => (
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

export default OfficePlants;