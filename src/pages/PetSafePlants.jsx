import spiderPlant from "../assets/spider_plant.jpg";
import arecaPalm from "../assets/areca_palm.jpg";
import calathea from "../assets/calathea.jpg";
import bostonFern from "../assets/boston_fern.jpg";
import parlorPalm from "../assets/parlor_palm.jpg";
import prayerPlant from "../assets/prayer_plant.jpg";
import Footer from "../components/Footer";
import PlantCard from "../components/PlantCard";

const petSafePlants = [
  {
    title: "Spider Plant",
    price: 499,
    rating: 4.9,
    image: spiderPlant,
    description: "Safe for cats & dogs",
    category: "Pet Safe",
    maintenance: "Low Care",
  },
  {
    title: "Areca Palm",
    price: 799,
    rating: 4.8,
    image: arecaPalm,
    description: "Pet-friendly air purifier",
    category: "Pet Safe",
    maintenance: "Medium Care",
  },
  {
    title: "Calathea",
    price: 699,
    rating: 4.7,
    image: calathea,
    description: "Beautiful leaves & non-toxic",
    category: "Pet Safe",
    maintenance: "Medium Care",
  },
  {
    title: "Boston Fern",
    price: 649,
    rating: 4.8,
    image: bostonFern,
    description: "Adds humidity to rooms",
    category: "Pet Safe",
    maintenance: "Medium Care",
  },
  {
    title: "Parlor Palm",
    price: 899,
    rating: 4.9,
    image: parlorPalm,
    description: "Elegant and pet-safe",
    category: "Pet Safe",
    maintenance: "Low Care",
  },
  {
    title: "Prayer Plant",
    price: 599,
    rating: 4.7,
    image: prayerPlant,
    description: "Unique leaves safe for pets",
    category: "Pet Safe",
    maintenance: "Low Care",
  },
];
const PetSafePlants = () => {
  return (
    <>
      <section className="min-h-screen bg-[#F5FFF8] px-6 py-16">
        <div className="max-w-7xl mx-auto">

          {/* Heading */}
          <div className="text-center mb-14">
            <span className="bg-[#D8F3DC] text-[#1B4332] px-4 py-2 rounded-full text-sm">
              🐾 Pet-Friendly Collection
            </span>

            <h1 className="text-4xl md:text-5xl font-bold text-[#1B4332] font-playfair mt-5">
              Pet Safe Plants
            </h1>

            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Beautiful, non-toxic plants
              specially selected to keep your
              furry friends safe and healthy.
            </p>
          </div>

          {/* Plant Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {petSafePlants.map((plant, index) => (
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

export default PetSafePlants;