import owner from "../assets/owner.jpeg";
import { FaInstagram } from "react-icons/fa";
import { motion } from "framer-motion";
function Owner() {
  return (
    <section className="py-24 bg-black">
      <div className="max-w-6xl mx-auto px-6">

        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div className="flex justify-center">
            <img
              src={owner}
              alt="Owner"
              className="w-80 h-80 rounded-full object-cover border-4 border-yellow-500"
            />
          </div>

          <div>
            <p className="text-yellow-500 uppercase tracking-widest">
              Meet The Owner
            </p>

            <h2 className="text-5xl font-bold mt-3">
              Rehan Shaikh
            </h2>

            <p className="text-gray-400 mt-5">
              Passionate about professional grooming and customer
              satisfaction. Providing quality haircuts and styling
              services with attention to detail.
            </p>

            <a
              href="https://www.instagram.com/cutsbyrehan.s?igsh=MTc1cTY5bGx1MjJwMw=="
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 mt-8 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-6 py-3 rounded-xl font-semibold"
            >
              <FaInstagram />
              Follow on Instagram
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Owner;