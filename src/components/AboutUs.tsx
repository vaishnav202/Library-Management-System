export default function AboutUs() {
  return (
    <section className="w-full px-6 md:px-20 py-12 bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* Left Text Section */}
        <div>
          <h2 className="text-4xl font-bold mb-6">About Us</h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,
            when an unknown printer took a galley of type and scrambled it to make a type
            specimen book. It has survived not only five centuries, but also the leap into
            electronic typesetting, remaining essentially unchanged. It was popularised in
            the 1960s with the release of Letraset sheets containing Lorem Ipsum passages,
            and more recently with desktop publishing software like Aldus PageMaker
            including versions of Lorem Ipsum.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots
            in a piece of classical Latin literature from 45 BC, making it over 2000 years
            old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia,
            looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum
            passage, and going through the cites of the word in classical literature,
            discovered the undoubtable source.
          </p>
        </div>

        {/* Right Image Section */}
        <div>
          <img
            src="/library.jpg"
            alt="Library"
            className="rounded-lg shadow-lg w-full object-cover"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}