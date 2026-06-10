import {
  FaCut,
  FaSprayCan,
  FaUserTie,
  FaMagic
} from "react-icons/fa";
import { motion } from "framer-motion";
const services = [
  {
    title: "Haircut",
    icon: FaCut,
  },
  {
    title: "Beard Styling",
    icon: FaUserTie,
  },
  {
    title: "Hair Wash",
    icon: FaSprayCan,
  },
  {
    title: "Hair Setting",
    icon: FaMagic,
  },
];

function Services() {
  return (
    <section id="services" className="py-24">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-center text-5xl font-bold mb-14">
          Our Services
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="glass p-8 rounded-2xl hover:-translate-y-3 duration-300"
              >
                <Icon
                  size={40}
                  className="text-yellow-500 mb-5"
                />

                <h3 className="text-xl font-semibold">
                  {service.title}
                </h3>
              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}

export default Services;