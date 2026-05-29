import snakePlant from "../assets/snake_plant.jpg";
import peaceLily from "../assets/peace_lily.jpg";
import pothos from "../assets/golden_pothos.jpg";
import aloeVera from "../assets/alovera.jpg";
import spiderPlant from "../assets/spider_plant.jpg";
import lavender from "../assets/lavender_plant.jpg";
import rose from "../assets/rose.jpg";
import hibiscus from "../assets/hibiscus.jpg";
import cactus from "../assets/cactus.jpg";
import orchid from "../assets/orchid.jpg";
import jadePlant from "../assets/jade_plant.jpg";
import hangingPlant from "../assets/hanging_plant.jpg";

export const plantCategories = {
  indoor: {
    title: "Indoor Plants",
    subtitle:
      "Bring freshness and elegance into your home.",
    emoji: "🏡",
    plants: [
      {
        id: 1,
        name: "Snake Plant",
        description:
          "A hardy indoor plant that purifies air and grows in low light.",
        price: 499,
        oldPrice: 699,
        rating: 4.9,
        reviews: 230,
        discount: "29% OFF",
        image: snakePlant,
        care: "Easy Care",
      },
      {
        id: 2,
        name: "Peace Lily",
        description:
          "Elegant flowering plant known for improving indoor air quality.",
        price: 699,
        oldPrice: 899,
        rating: 4.8,
        reviews: 185,
        discount: "22% OFF",
        image: peaceLily,
        care: "Air Purifier",
      },
      {
        id: 3,
        name: "Golden Pothos",
        description:
          "Low-maintenance trailing plant perfect for homes and offices.",
        price: 449,
        oldPrice: 599,
        rating: 4.7,
        reviews: 142,
        discount: "25% OFF",
        image: pothos,
        care: "Low Light",
      },
    ],
  },

  outdoor: {
    title: "Outdoor Plants",
    subtitle:
      "Perfect plants for gardens & balconies.",
    emoji: "🌿",
    plants: [
      {
        id: 4,
        name: "Rose",
        description:
          "Beautiful flowering plant ideal for gardens and gifting.",
        price: 399,
        oldPrice: 599,
        rating: 4.8,
        reviews: 190,
        discount: "33% OFF",
        image: rose,
        care: "Flowering",
      },
      {
        id: 5,
        name: "Hibiscus",
        description:
          "Bright tropical flowers that bloom beautifully in sunlight.",
        price: 499,
        oldPrice: 699,
        rating: 4.7,
        reviews: 158,
        discount: "28% OFF",
        image: hibiscus,
        care: "Sun Loving",
      },
    ],
  },

  succulents: {
    title: "Succulents",
    subtitle:
      "Stylish and low-maintenance beauties.",
    emoji: "🌵",
    plants: [
      {
        id: 6,
        name: "Aloe Vera",
        description:
          "Medicinal succulent with healing and skincare benefits.",
        price: 499,
        oldPrice: 699,
        rating: 4.8,
        reviews: 201,
        discount: "29% OFF",
        image: aloeVera,
        care: "Healing Plant",
      },
      {
        id: 7,
        name: "Cactus",
        description:
          "Minimal maintenance plant perfect for modern interiors.",
        price: 399,
        oldPrice: 549,
        rating: 4.6,
        reviews: 130,
        discount: "27% OFF",
        image: cactus,
        care: "Minimal Water",
      },
      {
        id: 8,
        name: "Jade Plant",
        description:
          "Lucky indoor succulent believed to bring prosperity.",
        price: 599,
        oldPrice: 799,
        rating: 4.9,
        reviews: 220,
        discount: "25% OFF",
        image: jadePlant,
        care: "Lucky Plant",
      },
    ],
  },

  flowering: {
    title: "Flowering Plants",
    subtitle:
      "Add color and fragrance to your space.",
    emoji: "🌸",
    plants: [
      {
        id: 9,
        name: "Orchid",
        description:
          "Luxury flowering plant that enhances home décor beautifully.",
        price: 799,
        oldPrice: 999,
        rating: 4.9,
        reviews: 176,
        discount: "20% OFF",
        image: orchid,
        care: "Elegant",
      },
      {
        id: 10,
        name: "Lavender",
        description:
          "Relaxing aromatic plant known for calming fragrance.",
        price: 699,
        oldPrice: 899,
        rating: 4.8,
        reviews: 160,
        discount: "22% OFF",
        image: lavender,
        care: "Relaxing Aroma",
      },
    ],
  },

  airPurifying: {
    title: "Air Purifying Plants",
    subtitle:
      "Cleaner air, healthier living.",
    emoji: "🍃",
    plants: [
      {
        id: 11,
        name: "Spider Plant",
        description:
          "Excellent air purifier that removes indoor toxins naturally.",
        price: 549,
        oldPrice: 749,
        rating: 4.8,
        reviews: 175,
        discount: "27% OFF",
        image: spiderPlant,
        care: "Purifies Air",
      },
      {
        id: 12,
        name: "Snake Plant",
        description:
          "Produces oxygen and improves bedroom air quality.",
        price: 499,
        oldPrice: 699,
        rating: 4.9,
        reviews: 240,
        discount: "29% OFF",
        image: snakePlant,
        care: "Oxygen Booster",
      },
    ],
  },

  lowMaintenance: {
    title: "Low Maintenance Plants",
    subtitle:
      "Perfect for busy lifestyles.",
    emoji: "💧",
    plants: [
      {
        id: 13,
        name: "Golden Pothos",
        description:
          "Beginner-friendly indoor plant requiring minimal care.",
        price: 399,
        oldPrice: 599,
        rating: 4.7,
        reviews: 138,
        discount: "33% OFF",
        image: pothos,
        care: "Beginner Friendly",
      },
      {
        id: 14,
        name: "Snake Plant",
        description:
          "Thrives with little water and indirect sunlight.",
        price: 499,
        oldPrice: 699,
        rating: 4.9,
        reviews: 215,
        discount: "29% OFF",
        image: snakePlant,
        care: "Needs Less Water",
      },
    ],
  },

  hanging: {
    title: "Hanging Plants",
    subtitle:
      "Beautify your walls & balconies.",
    emoji: "🪴",
    plants: [
      {
        id: 15,
        name: "Hanging Fern",
        description:
          "Decorative hanging plant perfect for balconies and interiors.",
        price: 699,
        oldPrice: 899,
        rating: 4.8,
        reviews: 149,
        discount: "22% OFF",
        image: hangingPlant,
        care: "Decorative",
      },
      {
        id: 16,
        name: "Spider Plant",
        description:
          "Pet-friendly hanging plant with beautiful green leaves.",
        price: 499,
        oldPrice: 699,
        rating: 4.7,
        reviews: 161,
        discount: "29% OFF",
        image: spiderPlant,
        care: "Pet Friendly",
      },
    ],
  },
};