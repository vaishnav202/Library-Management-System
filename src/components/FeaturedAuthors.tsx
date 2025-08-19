import { useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const authors = [
  { id: 1, name: "LILY MONROE", image: "/author1.jpg" },
  { id: 2, name: "MICHAEL KANE", image: "/author2.jpg" },
  { id: 3, name: "EMILIA FOX", image: "/author3.jpg" },
  { id: 4, name: "NATHAN COLE", image: "/author4.jpg" },
  { id: 5, name: "LIAM HAYES", image: "/author5.jpg" },
  { id: 6, name: "AMELIA PIERCE", image: "/author6.jpg" },
  { id: 7, name: "LIAM HAYES", image: "/author7.jpg" },
  { id: 8, name: "AMELIA PIERCE", image: "/author8.jpg" },
];

export default function FeaturedAuthors() {
  const [startIndex, setStartIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(6);
  const [direction, setDirection] = useState<"left" | "right">("right");

  // Handle responsiveness
  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth < 640) {
        setVisibleCount(2); // Mobile
      } else if (window.innerWidth < 1024) {
        setVisibleCount(4); // Tablet
      } else {
        setVisibleCount(8); // Desktop
      }
    };

    updateVisibleCount(); // Initial
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  const handleScroll = (dir: "left" | "right") => {
    setDirection(dir);
    if (dir === "left") {
      setStartIndex((prev) => (prev - 1 + authors.length) % authors.length);
    } else {
      setStartIndex((prev) => (prev + 1) % authors.length);
    }
  };

  const visibleAuthors = Array.from({ length: visibleCount }, (_, i) => {
    return authors[(startIndex + i) % authors.length];
  });

  return (
    <section className="w-full py-8 px-4 md:px-20 bg-[#FAF3F0]">
      {/* Header */}
      <div className="flex justify-between items-center  mb-6 px-4">
        <h2 className="text-3xl font-bold">Featured Authors</h2>
        <button className="bg-red-500 text-white px-4 py-2 rounded-full hover:bg-red-600">
          View All
        </button>
      </div>

      {/* Carousel */}
      <div className=" flex items-center justify-center overflow-hidden">
        {/* Left arrow */}
        <button
          onClick={() => handleScroll("left")}
          className=" z-10 bg-white shadow-md p-2 rounded-full hover:bg-gray-100"
        >
          <FaChevronLeft />
        </button>

        {/* Animated Authors */}
        <div className="w-full overflow-hidden px-10">
          <AnimatePresence mode="popLayout" custom={direction}>
            <motion.div
              key={startIndex}
              className="flex justify-between items-center space-x-6"
              initial={{ x: direction === "right" ? 100 : -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: direction === "right" ? -100 : 100, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
              {visibleAuthors.map((author) => (
                <div
                  key={author.id}
                  className="flex flex-col items-center flex-shrink-0"
                >
                  <img
                    src={author.image}
                    alt={author.name}
                    className="w-24 h-24 rounded-full object-cover border-2 border-gray-200"
                    loading="lazy"
                  />
                  <p className="mt-2 text-sm font-semibold text-gray-700 uppercase">
                    {author.name}
                  </p>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right arrow */}
        <button
          onClick={() => handleScroll("right")}
          className=" z-10 bg-white shadow-md p-2 rounded-full hover:bg-gray-100"
        >
          <FaChevronRight />
        </button>
      </div>
    </section>
  );
}
