import { useState } from "react";

type Book = {
  id: number;
  title: string;
  author: string;
  price: number;
  tag?: string; // "New", "Bestseller", "Limited"
  image: string;
};

const books: Book[] = [
  { id: 1, title: "Ascendant", author: "Michael Kane", price: 25, tag: "New", image: "/green-book.jpg" },
  { id: 2, title: "Broken Wings", author: "Lily Monroe", price: 22, tag: "Bestseller", image: "/black-book.jpg" },
  { id: 3, title: "Deadly Secrets", author: "Chloe Woods", price: 22, tag: "Bestseller", image: "/blue-book.jpg" },
  { id: 4, title: "Falling Stars", author: "Anna White", price: 18, tag: "Limited", image: "/white-book.jpg" },
  { id: 5, title: "Broken Wings", author: "Lily Monroe", price: 22, tag: "Bestseller", image: "/black-book.jpg" },
  { id: 6, title: "Ascendant", author: "Michael Kane", price: 25, tag: "New", image: "/green-book.jpg" },
];

export default function BooksPage() {
  const [category, setCategory] = useState("All");
  const [price, setPrice] = useState<[number, number]>([0, 35]);

  const minPrice = 0;
  const maxPrice = 100;

  const categories = ["All", "Featured Author", "Fiction", "Non-Fiction", "Lifestyle"];

  const handlePriceChange = (index: number, value: number) => {
    const newPrice: [number, number] = [...price] as [number, number];
    newPrice[index] = value;
    setPrice(newPrice);
  };

  const filteredBooks = books.filter(
    (book) =>
      book.price >= price[0] &&
      book.price <= price[1] &&
      (category === "All" || category === "Fiction") // TODO: map categories properly
  );

  return (
    <div className="flex flex-col px-4  md:flex-row  md:px-20">
      {/* Sidebar Filters */}
      <aside className="w-full md:w-64 p-4   md:border-r bg-white">
        <h2 className="text-lg font-semibold mb-4">Filters</h2>

        {/* Category */}
        <div className="mb-6">
          <h3 className="font-medium mb-2">Category</h3>
          <ul className="space-y-2">
            {categories.map((cat) => (
              <li
                key={cat}
                onClick={() => setCategory(cat)}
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

      {/* Books Grid */}
      <main className="flex-1 p-6">
        <h1 className="text-3xl font-bold mb-6">All Books</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBooks.map((book) => (
            <div key={book.id} className="border-1 rounded-lg p-4 bg-white shadow hover:shadow-lg transition-transform transform hover:scale-105">
              {book.tag && (
                <span className="inline-block bg-gray-800 text-white text-xs px-2 py-1 rounded mb-2">
                  {book.tag}
                </span>
              )}
              <img src={book.image} alt={book.title} className="w-full h-48 object-cover rounded" loading="lazy" />
              <h2 className="mt-4 font-semibold text-gray-800">
                {book.title} - {book.author}
              </h2>
              <p className="text-red-600 font-bold">${book.price} USD</p>
              <button className="mt-2 border-2 rounded-xl p-2 text-gray-500 cursor-pointer font-medium hover:bg-gray-500 hover:text-white">Book Now </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
