import { useState, useEffect } from "react";

type FiltersProps = {
  onFilterChange: (filters: { category: string; price: [number, number] }) => void;
};

export default function Filters({ onFilterChange }: FiltersProps) {
  const [category, setCategory] = useState("All");
  const [price, setPrice] = useState<[number, number]>([0, 500]);

  const minPrice = 0;
  const maxPrice = 1000;

  const categories = ["All", "Featured Author", "Fiction", "Non-Fiction", "Lifestyle"];

  const handleCategoryChange = (cat: string) => {
    setCategory(cat);
  };

  const handlePriceChange = (index: number, value: number) => {
    const newPrice: [number, number] = [...price] as [number, number];
    newPrice[index] = value;
    setPrice(newPrice);
  };

  // 🔹 Notify parent when filters change
  useEffect(() => {
    onFilterChange({ category, price });
  }, [category, price]);

  return (
    <aside className="w-full md:w-64 p-4 border-r bg-white">
      <h2 className="text-lg font-semibold mb-4">Filters</h2>

      {/* Category */}
      <div className="mb-6">
        <h3 className="font-medium mb-2">Category</h3>
        <ul className="space-y-2">
          {categories.map((cat) => (
            <li
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`cursor-pointer hover:text-orange-600 ${
                category === cat ? "text-orange-600 font-medium" : "text-gray-700"
              }`}
            >
              {cat}
            </li>
          ))}
        </ul>
      </div>

      {/* Price */}
      <div>
        <h3 className="font-medium mb-2">Price</h3>
        <div className="relative w-full h-6 flex items-center">
          <div className="absolute w-full h-1 bg-gray-300 rounded"></div>
          <div
            className="absolute h-1 bg-red-500 rounded"
            style={{
              left: `${((price[0] - minPrice) / (maxPrice - minPrice)) * 100}%`,
              right: `${100 - ((price[1] - minPrice) / (maxPrice - minPrice)) * 100}%`,
            }}
          ></div>
          {/* Min handle */}
          <input
            type="range"
            min={minPrice}
            max={maxPrice}
            value={price[0]}
            onChange={(e) => handlePriceChange(0, Number(e.target.value))}
            className="absolute w-full appearance-none bg-transparent
              [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4
              [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-red-500
              [&::-webkit-slider-thumb]:cursor-pointer"
          />
          {/* Max handle */}
          <input
            type="range"
            min={minPrice}
            max={maxPrice}
            value={price[1]}
            onChange={(e) => handlePriceChange(1, Number(e.target.value))}
            className="absolute w-full appearance-none bg-transparent
              [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4
              [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-red-500
              [&::-webkit-slider-thumb]:cursor-pointer"
          />
        </div>

        <div className="flex justify-between mt-4">
          <span className="px-3 py-1 bg-gray-200 rounded-full text-sm">{price[0].toFixed(2)}</span>
          <span className="px-3 py-1 bg-gray-200 rounded-full text-sm">{price[1].toFixed(2)}</span>
        </div>
      </div>
    </aside>
  );
}
