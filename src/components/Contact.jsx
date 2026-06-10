import {
  FaWhatsapp,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaClock
} from "react-icons/fa";
import { motion } from "framer-motion";
function Contact() {
  return (
    <section
      id="contact"
      className="py-24 bg-gradient-to-b from-black via-[#0d0d0d] to-black"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">

          <p className="text-yellow-500 uppercase tracking-[4px]">
            Get In Touch
          </p>

          <h2 className="text-5xl md:text-6xl font-bold mt-4">
            Contact Us
          </h2>

          <div className="w-24 h-1 bg-yellow-500 mx-auto mt-5 rounded-full"></div>

          <p className="text-gray-400 mt-6">
            Visit A1 Hair Salon for professional grooming services.
          </p>

        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-8">

          <div className="glass p-8 rounded-3xl text-center hover:-translate-y-2 duration-300">
            <FaMapMarkerAlt
              size={40}
              className="mx-auto text-yellow-500 mb-4"
            />

            <h3 className="text-xl font-semibold mb-3">
              Address
            </h3>

            <p className="text-gray-400">
              Martrushree Complex Ke Samne
            </p>
          </div>

          <div className="glass p-8 rounded-3xl text-center hover:-translate-y-2 duration-300">
            <FaPhoneAlt
              size={40}
              className="mx-auto text-yellow-500 mb-4"
            />

            <h3 className="text-xl font-semibold mb-3">
              Call Us
            </h3>

            <a
              href="tel:+919328662576"
              className="text-gray-400 hover:text-yellow-500"
            >
              +91 93286 62576
            </a>
          </div>

          <div className="glass p-8 rounded-3xl text-center hover:-translate-y-2 duration-300">
            <FaClock
              size={40}
              className="mx-auto text-yellow-500 mb-4"
            />

            <h3 className="text-xl font-semibold mb-3">
              Working Hours
            </h3>

            <p className="text-gray-400">
              Daily: 9:00 AM - 9:00 PM
            </p>
          </div>

        </div>

        {/* CTA */}
        <div className="mt-14 text-center">

          <a
            href="https://wa.me/919328662576"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 bg-green-600 hover:bg-green-500 px-8 py-4 rounded-xl text-lg font-semibold transition"
          >
            <FaWhatsapp size={24} />
            Chat on WhatsApp
          </a>

        </div>

      </div>
    </section>
  );
}

export default Contact;