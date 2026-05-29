import { useParams } from "react-router-dom";
import PlantCategoryPage from "../components/PlantCategoryPage";
import { plantCategories } from "../data/plantData";

const PlantCategory = () => {
  const { categoryName } = useParams();

  const categoryMap = {
    "indoor-plants": "indoor",
    "outdoor-plants": "outdoor",
    succulents: "succulents",
    "flowering-plants": "flowering",
    "air-purifying": "airPurifying",
    "low-maintenance": "lowMaintenance",
    "hanging-plants": "hanging",
  };

  const category =
    plantCategories[
      categoryMap[categoryName]
    ];

  if (!category) {
    return (
      <h1 className="text-center text-3xl mt-20">
        Category Not Found
      </h1>
    );
  }

  return (
    <PlantCategoryPage
      category={category}
    />
  );
};

export default PlantCategory;