import { useState } from "react";
import FilterSidebar from "./FilterSidebar";
import ProductCard from "./ProductCard";
import { useNavigate } from "react-router-dom";
import snake_plant from "../assets/snake_plant.jpg";
import hero_img from "../assets/hero_img.jpg";
import peace_lily from "../assets/peace_lily.jpg";
import lavender_plant from "../assets/lavender_plant.jpg";
import spider_plant from "../assets/spider_plant.jpg";
import rubber_plant from "../assets/rubber_plant.jpg";
import fiddle_leaf_fig from "../assets/fiddle_leaf_fig.jpg";
import zz_plant from "../assets/zz_plant.jpg";
import golden_pothos from "../assets/golden_pothos.jpg";

const plants = [
  {
    id: "shop-snake-plant",
    image: snake_plant,
    title: "Snake Plant",
    description:
      "Thrives in low light. Perfect for beginners.",
    price: 699,
    oldPrice: 899,
    category: "indoor",
    maintenance: "Low Care",
    rating: 4.9,
    reviews: 245,
    discount: "-20%",
  },
  {
    id: "shop-monstera-deliciosa",
    image: hero_img,
    title: "Monstera Deliciosa",
    description:
      "Iconic split-leaf beauty for living rooms.",
    price: 1299,
    oldPrice: 1799,
    category: "flowering",
    maintenance: "Medium Care",
    rating: 4.8,
    reviews: 180,
    discount: "-15%",
  },
  {
    id: "shop-peace-lily",
    image: peace_lily,
    title: "Peace Lily",
    description:
      "Blooms in low light, purifies air naturally.",
    price: 799,
    oldPrice: 999,
    category: "air purifying",
    maintenance: "Medium Care",
    rating: 4.7,
    reviews: 97,
    discount: "-20%",
  },
  {
    id: "shop-lavender-plant",
    image: lavender_plant,
    title: "Lavender Plant",
    description:
      "Fragrant purple blooms, calming and beautiful.",
    price: 549,
    oldPrice: 699,
    category: "flowering",
    maintenance: "Low Care",
    rating: 4.8,
    reviews: 176,
    discount: "-21%",
  },
  {
    id: "shop-spider-plant",
    image: spider_plant,
    title: "Spider Plant",
    description:
      "One of the easiest air purifying plants.",
    price: 299,
    oldPrice: 449,
    category: "air purifying",
    maintenance: "High Maintenance",
    rating: 4.4,
    reviews: 289,
    discount: "-33%",
  },
  {
    id: "shop-rubber-plant",
    image: rubber_plant,
    title: "Rubber Plant",
    description:
      "Bold glossy leaves bring modern drama.",
    price: 1099,
    oldPrice: 1399,
    category: "indoor",
    maintenance: "Medium Care",
    rating: 4.7,
    reviews: 134,
    discount: "-20%",
  },
  {
    id: "shop-fiddle-leaf-fig",
    image: fiddle_leaf_fig,
    title: "Fiddle Leaf Fig",
    description:
      "Statement piece with large violin-shaped leaves.",
    price: 2499,
    oldPrice: 2999,
    category: "indoor",
    maintenance: "Medium Care",
    rating: 4.5,
    reviews: 156,
    discount: "-16%",
  },
  {
    id: "shop-zz-plant",
    image: zz_plant,
    title: "ZZ Plant",
    description:
      "Near indestructible, thrives in neglect.",
    price: 899,
    oldPrice: 1199,
    category: "indoor",
    maintenance: "Low Care",
    rating: 4.9,
    reviews: 198,
    discount: "-20%",
  },
  {
    id: "shop-golden-pothos",
    image: golden_pothos,
    title: "Golden Pothos",
    description:
      "Hardy trailing vine, ideal for shelves.",
    price: 449,
    oldPrice: 599,
    category: "hanging",
    maintenance: "High Maintenance",
    rating: 4.6,
    reviews: 310,
    discount: "-20%",
  },
];

const ShopSection = ({
  searchQuery = "",
}) => {
  const [filters, setFilters] =
    useState({
      sortBy: "Popularity",
      maxPrice: 5000,
      plantType: "",
      maintenance: "",
    });

  const filteredPlants = plants
    .filter((plant) => {
      const matchesSearch =
        `${plant.title} ${plant.category}`
          .toLowerCase()
          .includes(
            searchQuery.toLowerCase()
          );

      const matchesPrice =
        plant.price <=
        filters.maxPrice;

      const matchesPlantType =
        !filters.plantType ||
        plant.category ===
          filters.plantType;

      const matchesMaintenance =
        !filters.maintenance ||
        plant.maintenance ===
          filters.maintenance;

      return (
        matchesSearch &&
        matchesPrice &&
        matchesPlantType &&
        matchesMaintenance
      );
    })
    .sort((a, b) => {
      switch (
        filters.sortBy
      ) {
        case "Price: Low to High":
          return (
            a.price - b.price
          );

        case "Price: High to Low":
          return (
            b.price - a.price
          );

        default:
          return 0;
      }
    });

    const navigate = useNavigate();

  return (

    <section
      id="shop"
      className="px-4 sm:px-8 lg:px-12 py-10 bg-[rgba(245,244,241,1)]"
    >
      <div className="flex flex-col lg:flex-row gap-6">

        {/* Sidebar */}
        <div className="w-full lg:w-70">
          <FilterSidebar
            filters={filters}
            setFilters={
              setFilters
            }
          />
        </div>

        {/* Products */}
        <div className="flex-1">

          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-3xl font-bold text-[#1B4332]">
                All Plants
              </h2>

              <p className="text-gray-500 text-sm">
                Showing{" "}
                {
                  filteredPlants.length
                }{" "}
                results
              </p>
            </div>

            <div className="flex gap-2">

              <button onClick={() => navigate("/all-categories")} className="w-10 h-10 rounded-xl bg-white border cursor-pointer hover:bg-gray-200 hover:-translate-y-1 transition-all duration-300">
                ☰
              </button>
            </div>
          </div>

          {/* Products */}
          {filteredPlants.length >
          0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredPlants.map(
                (
                  plant,
                  index
                ) => (
                  <ProductCard
                    key={index}
                    {...plant}
                  />
                )
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="text-6xl mb-4">
                🌿
              </div>

              <h2 className="text-2xl font-semibold text-gray-600">
                No plants found
              </h2>

              <p className="text-gray-400 mt-2">
                Try searching
                another plant
                name
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ShopSection;
