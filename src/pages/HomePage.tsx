import { useRef } from "react";
import AboutUs from "../components/AboutUs";
import BooksPage from "../components/BooksPage";
import FeaturedAuthors from "../components/FeaturedAuthors";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Testimonial from "../components/Testimonial";

const HomePage = () => {
  const aboutUsRef = useRef<HTMLDivElement>(null);
  const authorsRef = useRef<HTMLDivElement>(null);
  const booksRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  const scrollToAboutUs = () => {
    aboutUsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToAuthors = () => {
    authorsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToBooks = () => {
    booksRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToTestimonials = () => {
    testimonialsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    contactRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Header
        scrollToAboutUs={scrollToAboutUs}
        scrollToAuthors={scrollToAuthors}
        scrollToBooks={scrollToBooks}
        scrollToTestimonials={scrollToTestimonials}
        scrollToContact={scrollToContact}
      />
      <Hero />
      <div ref={aboutUsRef}>
        <AboutUs />
      </div>
      <div ref={authorsRef}>
        <FeaturedAuthors />
      </div>
      <div ref={booksRef}>
        <BooksPage />
      </div>
      <div ref={testimonialsRef}>
        <Testimonial />
      </div>
      <div ref={contactRef}>
        <Footer />
      </div>
    </>
  );
};

export default HomePage;