import aboutImage from "../assets/hero.jpg";
import { motion } from "framer-motion";
function About() {
  return (
    <section id="about" className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          <div>
            <img
              src={aboutImage}
              alt="Salon"
              className="rounded-2xl shadow-2xl"
            />
          </div>

          <div>
            <span className="text-yellow-500 uppercase tracking-widest">
              About Us
            </span>

            <h2 className="text-4xl md:text-5xl font-bold mt-4">
              Professional Grooming Experience
            </h2>

            <p className="text-gray-400 mt-6 leading-8">
              A1 Hair Salon provides quality haircuts, beard styling
              and grooming services at affordable prices.
              We focus on hygiene, customer satisfaction and
              modern styling techniques.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">

              <div className="glass p-5 rounded-xl">
                Affordable Pricing
              </div>

              <div className="glass p-5 rounded-xl">
                Professional Service
              </div>

              <div className="glass p-5 rounded-xl">
                Customer Satisfaction
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;