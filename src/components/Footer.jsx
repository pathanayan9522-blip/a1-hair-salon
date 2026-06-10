import { FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-black border-t border-yellow-500/20">

      <div className="max-w-7xl mx-auto px-6 py-10 text-center">

        <h2 className="text-3xl font-bold text-yellow-500">
          A1 Hair Salon
        </h2>

        <p className="text-gray-400 mt-4">
          Professional Haircut & Grooming Services
        </p>

        {/* Owner Instagram */}
        <div className="mt-6">
          <a
            href="https://www.instagram.com/cutsbyrehan.s?igsh=MTc1cTY5bGx1MjJwMw=="
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-white hover:text-yellow-500"
          >
            <FaInstagram />
            Owner Instagram
          </a>
        </div>

        {/* Developer Credit */}
        <div className="mt-8 text-gray-500">

          Website Designed & Developed by

          <a
            href="https://www.instagram.com/tech_studio_code?igsh=aHowOGZubWV5a2Fy"
            target="_blank"
            rel="noreferrer"
            className="text-yellow-500 ml-2"
          >
            Tech Studio Code
          </a>

        </div>

        <p className="mt-4 text-gray-600">
          © 2026 A1 Hair Salon. All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;