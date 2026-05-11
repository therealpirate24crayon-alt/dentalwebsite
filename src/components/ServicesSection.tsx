import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    title: "Therapeutic Dentistry",
    price: "150",
    category: "General",
    image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=80",
  },
  {
    title: "Teeth Whitening",
    price: "299",
    category: "Cosmetic",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80",
  },
  {
    title: "Dental Implants",
    price: "1,200",
    category: "Restorative",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
  },
  {
    title: "Dental Surgery",
    price: "500",
    category: "Surgical",
    image: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=800&q=80",
  },
];

export function ServicesSection() {
  return (
    <section className="bg-[#FEFCF0] py-20 sm:py-24 md:py-32 px-4 sm:px-6" id="services">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-black font-medium tracking-tight">
            The Most Popular Service We Provide
          </h2>
        </motion.div>

        {/* Horizontal scroll on mobile, grid on md+ */}
        <div
          className="flex md:grid md:grid-cols-4 gap-4 sm:gap-6 overflow-x-auto pb-6 snap-x snap-mandatory"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="min-w-[72vw] sm:min-w-[260px] md:min-w-0 h-[360px] sm:h-[400px] relative rounded-2xl overflow-hidden group cursor-pointer snap-start flex-shrink-0"
            >
              <img
                src={service.image}
                alt={service.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                <span className="bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-medium uppercase tracking-wider">
                  {service.category}
                </span>
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0">
                  <ArrowUpRight className="w-4 h-4 text-black" />
                </div>
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h3 className="text-lg sm:text-xl font-serif font-medium mb-1">{service.title}</h3>
                <p className="text-white/80 font-sans text-sm">From ${service.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
