import Footer from "./Footer";
import ProductCard from "./ProductCard";

const PlantCategoryPage = ({ category }) => {
  return (
    <>
      <section className="min-h-screen bg-[#F5FFF8]">

        {/* Hero Section */}
        <div className="relative overflow-hidden bg-linear-to-r from-[#1B4332] via-[#2D6A4F] to-[#40916C] py-24 px-6">

          {/* Background Blur Effects */}
          <div className="absolute top-0 left-0 w-72 h-72 bg-green-400/20 rounded-full blur-3xl" />

          <div className="absolute bottom-0 right-0 w-72 h-72 bg-green-200/10 rounded-full blur-3xl" />

          <div className="max-w-7xl mx-auto relative z-10">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-10">

              {/* Left Content */}
              <div className="text-center lg:text-left">

                <span className="bg-white/10 text-green-100 px-4 py-2 rounded-full text-sm border border-white/20 backdrop-blur-sm">
                  🌿 Explore Nature
                </span>

                <h1 className="text-4xl md:text-6xl font-extrabold text-white mt-5 leading-tight">
                  {category.title}
                </h1>

                <p className="text-green-100 mt-4 text-lg max-w-xl leading-relaxed italic">
                  Explore our beautiful collection of{" "}
                  {category.title.toLowerCase()} designed
                  to bring freshness, greenery, and life
                  to your home and workspace.
                </p>

              </div>

              {/* Right Card */}
              <div className="bg-white/10 border border-white/20 backdrop-blur-lg rounded-[30px] px-10 py-8 text-center shadow-2xl">

                <div className="text-6xl">
                  🌱
                </div>

                <h2 className="text-white text-3xl font-bold mt-4">
                  {category.plants.length}+
                </h2>

                <p className="text-green-100 text-sm mt-1">
                  Plants Available
                </p>

              </div>
            </div>
          </div>
        </div>

        {/* Product Cards */}
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {category.plants.map((plant, index) => (
              <ProductCard
                key={plant.id || index}
                id={plant.id || index}
                image={plant.image}
                title={plant.name}
                description={
                  plant.description ||
                  "Healthy and beautiful plant for your home."
                }
                price={plant.price}
                oldPrice={plant.oldPrice}
                category={category.title}
                rating={plant.rating || 4.8}
                reviews={plant.reviews || 120}
                discount={
                  plant.discount || "20% OFF"
                }
              />
            ))}

          </div>
        </div>

      </section>

      <Footer />
    </>
  );
};

export default PlantCategoryPage;