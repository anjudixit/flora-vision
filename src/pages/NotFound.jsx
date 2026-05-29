import Footer from "../components/Footer";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-[#F8FBF8] flex flex-col">
      <div className="flex-1 flex items-center justify-center px-6 py-20">
        <div className="max-w-2xl text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-[#1B4332]">404</h1>
          <p className="text-[#5F7A6E] mt-4 text-lg">
            Page not found.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default NotFound;

