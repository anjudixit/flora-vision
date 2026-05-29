const FilterSidebar = ({
  filters,
  setFilters,
}) => {
  const handleCheckbox = (
    type,
    value
  ) => {
    setFilters((prev) => ({
      ...prev,
      [type]:
        prev[type] === value
          ? ""
          : value,
    }));
  };

  const clearFilters = () => {
    setFilters({
      sortBy: "Popularity",
      maxPrice: 5000,
      plantType: "",
      maintenance: "",
    });
  };

  return (
    <div className="flex flex-col gap-4">

      {/* Header */}
      <div className="bg-white rounded-2xl p-4 shadow-sm flex justify-between items-center">
        <h2 className="font-semibold text-[#1B4332]">
          Filters
        </h2>

        <button
          onClick={clearFilters}
          className="text-[#2F6E52] text-sm hover:underline cursor-pointer"
        >
          Clear All
        </button>
      </div>

      {/* Sort */}
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <h3 className="font-medium text-sm text-gray-700 mb-3">
          Sort By
        </h3>

        <select
          value={filters.sortBy}
          onChange={(e) =>
            setFilters((prev) => ({
              ...prev,
              sortBy:
                e.target.value,
            }))
          }
          className="w-full bg-[#F7F7F7] rounded-xl px-4 py-3 outline-none border text-sm"
        >
          <option>
            Popularity
          </option>
          <option>
            Newest
          </option>
          <option>
            Price: Low to High
          </option>
          <option>
            Price: High to Low
          </option>
        </select>
      </div>

      {/* Price */}
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <h3 className="font-medium text-sm text-gray-700 mb-4">
          Price Range
        </h3>

        <input
          type="range"
          min="100"
          max="5000"
          value={
            filters.maxPrice
          }
          onChange={(e) =>
            setFilters((prev) => ({
              ...prev,
              maxPrice:
                Number(
                  e.target.value
                ),
            }))
          }
          className="w-full accent-[#2F6E52]"
        />

        <div className="flex justify-between text-sm text-[#2F6E52] mt-2">
          <span>₹100</span>
          <span>
            ₹
            {
              filters.maxPrice
            }
          </span>
        </div>
      </div>

      <FilterSection
        title="Plant Type"
        items={[
          "indoor",
          "flowering",
          "air purifying",
          "hanging",
        ]}
        selected={
          filters.plantType
        }
        onSelect={(item) =>
          handleCheckbox(
            "plantType",
            item
          )
        }
      />

      <FilterSection
        title="Maintenance"
        items={[
          "Low Care",
          "Medium Care",
          "High Maintenance",
        ]}
        selected={
          filters.maintenance
        }
        onSelect={(item) =>
          handleCheckbox(
            "maintenance",
            item
          )
        }
      />
    </div>
  );
};

export default FilterSidebar;

const FilterSection = ({
  title,
  items,
  selected,
  onSelect,
}) => {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm">
      <h3 className="font-medium text-sm text-gray-700 mb-3">
        {title}
      </h3>

      <div className="flex flex-col gap-2">
        {items.map((item) => (
          <label
            key={item}
            className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer"
          >
            <input
              type="checkbox"
              checked={
                selected === item
              }
              onChange={() =>
                onSelect(item)
              }
              className="accent-[#2F6E52]"
            />
            {item}
          </label>
        ))}
      </div>
    </div>
  );
};