import { useState, useEffect } from "react";
import { User, Menu, X, LogOut } from "lucide-react";
import { Link } from "react-router-dom";

interface HeaderProps {
  scrollToAboutUs: () => void;
  scrollToAuthors: () => void;
  scrollToBooks: () => void;
  scrollToTestimonials: () => void;
  scrollToContact: () => void;
}

export default function Header({
  scrollToAboutUs,
  scrollToAuthors,
  scrollToBooks,
  scrollToTestimonials,
  scrollToContact,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check localStorage for email on component mount
  useEffect(() => {
    const email = localStorage.getItem("userEmail");
    setIsLoggedIn(email === "user@gmail.com" || email === "admin@gmail.com");
  }, []);

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem("userEmail");
    setIsLoggedIn(false);
    setDropdownOpen(false);
  };

  // Handle scroll clicks (scroll and close mobile menu)
  const handleAboutClick = () => {
    scrollToAboutUs();
    setMenuOpen(false);
  };

  const handleAuthorsClick = () => {
    scrollToAuthors();
    setMenuOpen(false);
  };

  const handleBooksClick = () => {
    scrollToBooks();
    setMenuOpen(false);
  };

  const handleTestimonialsClick = () => {
    scrollToTestimonials();
    setMenuOpen(false);
  };

  const handleContactClick = () => {
    scrollToContact();
    setMenuOpen(false);
  };

  return (
    <header className="w-full shadow-sm border-b">
      <div className="mx-auto px-4 py-4 md:px-20 flex items-center justify-between">
        {/* Left side: Logo + Library Name */}
        <div className="flex items-center space-x-3">
          <img
            src="/logo.png"
            alt="Library Logo"
            className="h-12 w-auto"
          />
          <div>
            <h1 className="text-xl font-semibold text-gray-800">GRAND OAK</h1>
            <p className="text-sm text-gray-500">Public Library</p>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8 text-gray-700">
          {isLoggedIn ? (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center space-x-1 text-gray-700 hover:text-blue-600"
              >
                <span>Account</span>
                <User size={20} className="text-gray-600" />
              </button>
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border rounded-md shadow-lg z-10">
                  <button
                    onClick={handleLogout}
                    className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    <LogOut size={16} className="mr-2" />
                    Log Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="flex items-center space-x-1 text-gray-700 hover:text-blue-600">
              <span>Log In</span>
              <User size={20} className="text-gray-600" />
            </Link>
          )}
          <Link to="/" className="text-orange-600 font-medium">Home</Link>
          <button onClick={handleAboutClick} className="hover:text-blue-600">
            About
          </button>
          <button onClick={handleAuthorsClick} className="hover:text-blue-600">
            Authors
          </button>
          <button onClick={handleBooksClick} className="hover:text-blue-600">
            Books
          </button>
          <button onClick={handleTestimonialsClick} className="hover:text-blue-600">
            Testimonials
          </button>
          <button onClick={handleContactClick} className="hover:text-blue-600">
            Contact
          </button>
        </nav>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden p-2 text-gray-700"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav Drawer */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t shadow-sm">
          <nav className="flex flex-col space-y-4 px-6 py-4 text-gray-700">
            {isLoggedIn ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center space-x-1 text-gray-700 hover:text-blue-600"
                >
                  <span>Account</span>
                  <User size={20} className="text-gray-600" />
                </button>
                {dropdownOpen && (
                  <div className="mt-2 w-full bg-white border rounded-md shadow-lg">
                    <button
                      onClick={handleLogout}
                      className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      <LogOut size={16} className="mr-2" />
                      Log Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="flex items-center space-x-1 text-gray-700 hover:text-blue-600">
                <span>Log In</span>
                <User size={20} className="text-gray-600" />
              </Link>
            )}
            <Link to="/" className="text-orange-600 font-medium">Home</Link>
            <button onClick={handleAboutClick} className="text-left hover:text-blue-600">
              About
            </button>
            <button onClick={handleAuthorsClick} className="text-left hover:text-blue-600">
              Authors
            </button>
            <button onClick={handleBooksClick} className="text-left hover:text-blue-600">
              Books
            </button>
            <button onClick={handleTestimonialsClick} className="text-left hover:text-blue-600">
              Testimonials
            </button>
            <button onClick={handleContactClick} className="text-left hover:text-blue-600">
              Contact
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}