// src/components/ContactSection.tsx
import { FaFacebook, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#4C1D1D] py-16 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-serif font-bold text-white">Contact</h2>
        <p className="mt-3 text-gray-300 max-w-2xl mx-auto">
          Contact us to learn more about new releases, contact-free
          virtual events and grab and go checkout services available now.
        </p>
      </div>

      <div className="max-w-7xl mx-auto mt-12 grid md:grid-cols-3 gap-12 text-left">
        {/* Address */}
        <div>
          <h3 className="text-xl font-serif font-semibold text-gray-100 mb-4">
            Address
          </h3>
          <p className="text-gray-300 leading-relaxed">
            500 Terry Francine Street <br />
            San Francisco, <br />
            CA 94158
          </p>
          <p className="mt-4 text-gray-300">123-456-7890</p>
          <p className="text-gray-300">info@mysite.com</p>

          <div className="flex space-x-4 mt-4 text-gray-300">
            <a href="#" className="hover:text-red-300">
              <FaFacebook size={20} />
            </a>
            <a href="#" className="hover:text-red-300">
              <FaInstagram size={20} />
            </a>
          </div>
        </div>

        {/* Opening Hours */}
        <div>
          <h3 className="text-xl font-serif font-semibold text-gray-100 mb-4">
            Opening Hours
          </h3>
          <p className="text-gray-300">Mon - Fri: 8am - 8pm</p>
          <p className="text-gray-300">Saturday: 9am - 7pm</p>
          <p className="text-gray-300">Sunday: 9am - 8pm</p>
        </div>

        {/* Contact Form */}
        <div>
          <h3 className="text-xl font-serif font-semibold text-gray-100 mb-4">
            Ask Us Anything
          </h3>
          <form className="text-white grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="First name *"
              className="border-b border-gray-400 text-white bg-transparent focus:outline-none py-2"
              required
            />
            <input
              type="text"
              placeholder="Last name *"
              className="border-b border-gray-400 bg-transparent focus:outline-none py-2"
              required
            />
            <input
              type="email"
              placeholder="Email *"
              className="border-b border-gray-400 bg-transparent focus:outline-none py-2 col-span-1 md:col-span-2"
              required
            />
            <input
              type="text"
              placeholder="Subject"
              className="border-b border-gray-400 bg-transparent focus:outline-none py-2 col-span-1 md:col-span-2"
            />
            <textarea
              placeholder="Leave us a message..."
              className="border-b border-gray-400 bg-transparent focus:outline-none py-2 col-span-1 md:col-span-2"
              rows={3}
            ></textarea>
            <button
              type="submit"
              className="col-span-1 md:col-span-2 bg-[#C53010] hover:bg-[#A6280D] text-white py-2 px-6 mt-4 transition"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </footer>
  );
}
