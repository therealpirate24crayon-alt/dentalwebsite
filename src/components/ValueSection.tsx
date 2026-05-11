import { motion } from "framer-motion";
import { ArrowRight, Shield, Star, Heart } from "lucide-react";

const values = [
  {
    icon: Shield,
    title: "Unmatched Safety Standards",
    description: "Every procedure follows the strictest sterilization and safety protocols, so you can relax knowing you're in expert hands.",
  },
  {
    icon: Star,
    title: "Award-Winning Care",
    description: "Recognized by the British Dental Association for excellence in patient experience and clinical outcomes.",
  },
  {
    icon: Heart,
    title: "Built Around You",
    description: "We take time to understand your goals, anxieties, and schedule — then build a plan that fits your life.",
  },
];

export function ValueSection() {
  return (
    <section className="bg-[#1E0B3B] text-white py-20 sm:py-24 md:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-medium leading-[1.1] tracking-tight mb-10 sm:mb-12">
            We Offer More Than Just Dental Services
          </h2>

          <div className="space-y-6 sm:space-y-8 mb-10 sm:mb-12">
            {values.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon className="w-4 h-4 text-white/70" />
                  </div>
                  <div>
                    <p className="font-semibold text-white mb-1 text-sm sm:text-base">{item.title}</p>
                    <p className="text-white/60 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.button
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="group flex items-center gap-0 bg-white text-black rounded-full overflow-hidden hover:bg-gray-100 transition-colors"
            data-testid="button-make-appointment"
          >
            <span className="px-5 sm:px-6 py-3 sm:py-4 font-bold text-xs sm:text-sm uppercase tracking-widest">
              Make an Appointment
            </span>
            <div className="bg-[#C0392B] text-white p-3 sm:p-4 h-full flex items-center justify-center group-hover:bg-[#a93226] transition-colors">
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
          </motion.button>
        </motion.div>

        {/* Right Column — Image */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl overflow-hidden h-[320px] sm:h-[420px] md:h-[600px]"
        >
          <img
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=80"
            alt="Dental procedure"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1E0B3B]/40 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
