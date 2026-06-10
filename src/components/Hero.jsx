import hero from "../assets/hero.jpg";
import { FaWhatsapp, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center"
      style={{
        backgroundImage: `url(${hero})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/75"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">

        <span className="inline-block px-4 py-2 mb-6 rounded-full border border-yellow-500 text-yellow-400 text-sm tracking-widest uppercase">
          Premium Grooming Experience
        </span>

        <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
          A1 <span className="text-yellow-500">Hair Salon</span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-gray-300">
          Professional Haircut & Grooming Services For Modern Gentlemen.
          Quality Service, Clean Environment, and Customer Satisfaction.
        </p>

        {/* Location */}
        <div className="flex justify-center items-center gap-2 mt-6 text-gray-300">
          <FaMapMarkerAlt className="text-yellow-500" />
          <span>Martrushree Complex Ke Samne</span>
        </div>

        {/* Experience */}
        <div className="mt-8 inline-block glass px-6 py-3 rounded-xl">
          <span className="text-yellow-500 font-bold">
            1+ Year Experience
          </span>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">

          <a
            href="tel:+9193286 62576"
            className="flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-8 py-4 rounded-xl transition duration-300"
          >
            <FaPhone />
            Call Now
          </a>

          <a
            href="https://wa.me/919328662576"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white font-semibold px-8 py-4 rounded-xl transition duration-300"
          >
            <FaWhatsapp />
            WhatsApp
          </a>

        </div>
      </div>
    </section>
  );
}

export default Hero;