import { useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight, FaQuoteRight } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  { id: 1, name: "James M.", text: "I've been using this site for over a year, and I love how easy it is to browse and buy eBooks. The selection is vast, and I always find something new to read. Highly recommended!", image: "/author1.jpg", bg: "bg-green-100" },
  { id: 2, name: "Sarah K.", text: "The user experience here is fantastic. I love how easy it is to find exactly what I'm looking for, plus the recommendations have helped me discover some amazing new authors!", image: "/author2.jpg", bg: "bg-red-100" },
  { id: 3, name: "Kathleen J.", text: "I've been a book lover for years, and this site is now my go-to! The selection is impressive, especially for romance and thriller fans like me. I always find something fresh and exciting!", image: "/author3.jpg", bg: "bg-orange-100" },
  { id: 4, name: "Daniel P.", text: "Fantastic platform with a huge variety of books. I’ve found so many hidden gems thanks to this site!", image: "/author4.jpg", bg: "bg-blue-100" },
];

export default function Testimonial() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(1);
  const [direction, setDirection] = useState(0); // for animation direction

  useEffect(() => {
    const updateItems = () => {
      if (window.innerWidth >= 768) {
        setItemsPerPage(3);
      } else {
        setItemsPerPage(1);
      }
      setCurrentIndex(0);
    };
    updateItems();
    window.addEventListener("resize", updateItems);
    return () => window.removeEventListener("resize", updateItems);
  }, []);

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setDirection(1);
    setCurrentIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const visibleTestimonials = Array.from({ length: itemsPerPage }, (_, i) => {
    const index = (currentIndex + i) % testimonials.length;
    return testimonials[index];
  });

  return (
    <section className="w-full py-16 px-6 md:px-20 bg-[#FAF3F0] relative overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <h2 className="text-3xl md:text-4xl font-bold">Our Readers Say</h2>
        <FaQuoteRight className="text-red-500 text-3xl" />
      </div>

      {/* Carousel */}
      <div className="relative flex items-center overflow-hidden">
        <button
          onClick={prevSlide}
          className="absolute top-1/2 left-0 transform -translate-y-1/2 z-20 p-3 bg-white rounded-full shadow hover:bg-gray-100"
        >
          <FaChevronLeft />
        </button>

        {/* Animated Slides */}
        <div className="flex w-full justify-center overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentIndex}
              className="flex w-full justify-center"
              custom={direction}
              initial={{ x: direction > 0 ? 300 : -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: direction > 0 ? -300 : 300, opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
            >
              {visibleTestimonials.map((t) => (
                <div
                  key={t.id}
                  className="w-full md:w-1/3 flex-shrink-0 px-4"
                >
                  <div
                    className={`p-8 rounded-2xl shadow ${t.bg} text-center h-full`}
                  >
                    <img
                      src={t.image}
                      alt={t.name}
                      className="w-16 h-16 rounded-full mx-auto mb-4 object-cover"
                      loading="lazy"
                    />
                    <p className="text-gray-700 italic mb-4">“{t.text}”</p>
                    <p className="font-semibold text-red-500">— {t.name}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          onClick={nextSlide}
          className="absolute top-1/2 right-0 transform -translate-y-1/2 z-20 p-3 bg-white rounded-full shadow hover:bg-gray-100"
        >
          <FaChevronRight />
        </button>
      </div>
    </section>
  );
}
