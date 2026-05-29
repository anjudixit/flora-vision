import { useState } from "react";
import {
  FiUploadCloud,
  FiCheckCircle,
  FiAlertCircle,
  FiLoader,
} from "react-icons/fi";
import { FaLeaf } from "react-icons/fa";

const DiseaseDetection = () => {
  const [image, setImage] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Upload image
  const handleImageUpload = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImageFile(file);
      setImage(URL.createObjectURL(file));
      setResult(null);
      setError("");
    }
  };

  // Detect disease
  const handleDetect = async () => {
    if (!imageFile) {
      alert("Please upload an image first");
      return;
    }

    const formData = new FormData();
    formData.append("image", imageFile);

    try {
      setLoading(true);
      setError("");

      const res = await fetch(
        "http://localhost:5001/predict",
        {
          method: "POST",
          body: formData,
        }
      );

      if (!res.ok) {
        throw new Error("Server error");
      }

      const data = await res.json();

      setResult(data);
    } catch (err) {
      console.error(err);
      setError(
        "Failed to detect disease. Make sure Flask server is running."
      );
    } finally {
      setLoading(false);
    }
  };

  // Disease formatting
  const formattedDisease =
    result?.disease
      ?.replace(/___/g, " ")
      ?.replace(/__/g, " ")
      ?.replace(/_/g, " ") || "Unknown";

  const isHealthy =
    result?.disease
      ?.toLowerCase()
      ?.includes("healthy");

  const getRiskLevel = (confidence) => {
    if (confidence >= 85) {
      return {
        label: "⚠ High Risk",
        color: "text-red-600",
        bg: "bg-red-100",
      };
    }

    if (confidence >= 60) {
      return {
        label: "🟠 Medium Risk",
        color: "text-yellow-600",
        bg: "bg-yellow-100",
      };
    }

    return {
      label: "🟢 Low Risk",
      color: "text-green-600",
      bg: "bg-green-100",
    };
  };

  const risk = result
    ? getRiskLevel(result.confidence)
    : null;

  return (
    <div className="bg-[#F8FBF8] min-h-screen pb-24">

      {/* HERO */}
      <section className="bg-linear-to-br from-[#1B4332] via-[#2F6E52] to-[#40916C] text-white py-20 px-6 relative overflow-hidden">

        <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-4xl mx-auto text-center">

          <div className="flex justify-center mb-5">
            <div className="w-20 h-20 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center text-4xl">
              <FaLeaf />
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold">
            AI Plant Disease Detection 🌿
          </h1>

          <p className="text-[#D7EFE2] mt-5 text-lg italic max-w-2xl mx-auto">
            Upload a plant leaf image and get
            instant AI-powered disease diagnosis.
          </p>

        </div>
      </section>

      {/* Upload Section */}
      <section className="px-5 lg:px-20 py-14">

        <div className="max-w-5xl mx-auto bg-white rounded-[35px] shadow-xl border border-[#E6EFE8] p-8 md:p-10">

          <h2 className="text-3xl font-bold text-center text-[#1B4332]">
            Upload Plant Image
          </h2>

          <p className="text-center text-[#6B8E7E] mt-2">
            JPG, PNG & JPEG Supported
          </p>

          {/* Upload box */}
          <label className="mt-8 border-2 border-dashed border-[#B7D6C2] rounded-[30px] bg-[#F8FBF8] hover:bg-[#F3FBF5] transition flex flex-col items-center justify-center p-10 cursor-pointer">

            {!image ? (
              <>
                <FiUploadCloud className="text-6xl text-[#2F6E52]" />

                <h3 className="text-xl font-semibold text-[#1B4332] mt-5">
                  Click to Upload Plant Image
                </h3>

                <p className="text-sm text-gray-500 mt-2">
                  High quality leaf image gives better results
                </p>
              </>
            ) : (
              <img
                src={image}
                alt="preview"
                className="w-full max-h-96 object-cover rounded-3xl"
              />
            )}

            <input
              type="file"
              className="hidden"
              accept="image/*"
              onChange={handleImageUpload}
            />
          </label>

          {/* Error */}
          {error && (
            <div className="bg-red-100 text-red-600 p-4 rounded-2xl mt-5">
              {error}
            </div>
          )}

          {/* Detect Button */}
          <button
            onClick={handleDetect}
            disabled={loading}
            className="w-full mt-8 bg-[#2F6E52] hover:bg-[#1B4332] text-white py-4 rounded-2xl font-semibold text-lg transition flex justify-center items-center gap-3"
          >
            {loading ? (
              <>
                <FiLoader className="animate-spin" />
                Detecting Disease...
              </>
            ) : (
              "Detect Disease"
            )}
          </button>

        </div>
      </section>

      {/* Result */}
      {result && (
        <section className="px-5 lg:px-20 pb-20">

          <div className="max-w-6xl mx-auto bg-white rounded-[35px] shadow-xl overflow-hidden">

            {/* Header */}
            <div className="bg-linear-to-r from-[#1B4332] to-[#40916C] p-8 text-white">

              <div className="flex flex-col md:flex-row justify-between gap-5">

                <div>
                  <p className="uppercase text-green-200 text-sm tracking-widest">
                    AI Detection Result
                  </p>

                  <h2 className="text-3xl font-bold mt-2">
                    {formattedDisease}
                  </h2>
                </div>

                <div className="bg-white/10 backdrop-blur-lg rounded-2xl px-6 py-5 text-center">
                  <p className="text-sm text-green-200">
                    Confidence
                  </p>

                  <h2 className="text-3xl font-bold">
                    {result?.confidence?.toFixed(
                      1
                    )}
                    %
                  </h2>
                </div>

              </div>
            </div>

            <div className="p-8">

              {/* Confidence */}
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-[#1B4332]">
                    AI Confidence Score
                  </span>

                  <span className="font-bold text-[#2F6E52]">
                    {result.confidence.toFixed(2)}%
                  </span>
                </div>

                <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="bg-[#2F6E52] h-full rounded-full transition-all duration-1000"
                    style={{
                      width: `${result.confidence}%`,
                    }}
                  />
                </div>
              </div>

              {/* Risk */}
              {!isHealthy && risk && (
                <div className="mt-5">
                  <span
                    className={`px-4 py-2 rounded-full text-sm font-semibold ${risk.bg} ${risk.color}`}
                  >
                    {risk.label}
                  </span>
                </div>
              )}

              {/* Grid */}
              <div className="grid lg:grid-cols-2 gap-8 mt-8">

                {/* Disease info */}
                <div className="bg-[#F7FCF8] rounded-[30px] p-6 border">

                  <div className="flex items-center gap-3">
                    <FiAlertCircle className="text-orange-500 text-2xl" />

                    <h3 className="text-2xl font-bold text-[#1B4332]">
                      Disease Information
                    </h3>
                  </div>

                  <p className="mt-5 text-[#5F7A6E] leading-8">
                    {result.description}
                  </p>

                </div>

                {/* Treatment */}
                <div className="bg-[#F7FCF8] rounded-[30px] p-6 border">

                  <div className="flex items-center gap-3">
                    <FiCheckCircle className="text-green-600 text-2xl" />

                    <h3 className="text-2xl font-bold text-[#1B4332]">
                      Recommended Treatment
                    </h3>
                  </div>

                  <div className="mt-5 space-y-3">
                    {result?.treatment?.map(
                      (item, index) => (
                        <div
                          key={index}
                          className="bg-green-50 p-4 rounded-2xl flex gap-3"
                        >
                          <span>✔</span>
                          <p>{item}</p>
                        </div>
                      )
                    )}
                  </div>

                </div>

              </div>

              {/* Prevention */}
              {result?.prevention?.length >
                0 && (
                <div className="mt-10 bg-[#FFFBEF] border rounded-[30px] p-6">

                  <h3 className="text-2xl font-bold text-[#1B4332] mb-5">
                    🌿 Prevention Tips
                  </h3>

                  <div className="grid md:grid-cols-2 gap-4">
                    {result.prevention.map(
                      (tip, index) => (
                        <div
                          key={index}
                          className="bg-white p-4 rounded-2xl border"
                        >
                          {tip}
                        </div>
                      )
                    )}
                  </div>

                </div>
              )}

              {/* Reset */}
              <div className="flex justify-center mt-10">
                <button
                  onClick={() => {
                    setImage(null);
                    setImageFile(null);
                    setResult(null);
                    setError("");
                  }}
                  className="bg-[#2F6E52] hover:bg-[#1B4332] text-white px-8 py-4 rounded-2xl font-semibold"
                >
                  Detect Another Plant
                </button>
              </div>

            </div>
          </div>

        </section>
      )}
    </div>
  );
};

export default DiseaseDetection;