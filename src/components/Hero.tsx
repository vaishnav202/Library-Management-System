export default function Hero() {
  return (
    <section className="bg-[#FAF3F0] w-full">
      <div className="p-10 md:p-20 relative mx-auto flex flex-col md:flex-row justify-start items-center">
        {/* Left side - Image */}
        <div className="md:w-2/3 overflow-hidden rounded-lg shadow-lg">
          <img
            src="/hero.jpg"
            alt="Library visitors"
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>

        {/* Right side - Text Card */}
        <div className="absolute w-sm hidden md:block h-fit p-4 md:w-md lg:w-lg lg:p-8 xl:w-xl xl:p-16 right-20 bg-[#4C1D1D] text-white">
          <h1 className="text-2xl lg:text-3xl xl:text-5xl font-serif font-normal italic leading-snug">
            Welcome to Grand Oak Public Library
          </h1>
          <p className="mt-4 text-sm lg:text-lg text-gray-200">
            Grab-and-go book checkout services now available
          </p>
          <button className="mt-6 bg-[#E63915] hover:bg-[#c52d11] text-white px-6 py-3 rounded-sm font-medium transition">
            Learn How
          </button>
        </div>
        {/* Mobile Text Card */}
        <div className="w-screen sm:w-sm block md:hidden mt-4 h-fit p-4 bg-[#4C1D1D] text-white">
          <h1 className="text-xl font-serif font-normal italic leading-snug">
            Welcome to Grand Oak Public Library
          </h1>
          <p className="mt-4 text-xs lg:text-lg text-gray-200">
            Grab-and-go book checkout services now available
          </p>
          <button className="mt-6 bg-[#E63915] hover:bg-[#c52d11] text-white text-sm px-6 py-3 rounded-sm font-medium transition">
            Learn How
          </button>
        </div>
      </div>
    </section>
  );
}