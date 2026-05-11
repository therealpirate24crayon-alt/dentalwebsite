import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative w-full h-[100dvh] overflow-hidden bg-black flex items-end">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1920&q=80"
          alt="Dental care background"
          className="w-full h-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full px-4 sm:px-6 pb-10 sm:pb-16 md:pb-24 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 md:gap-12">

          {/* Left Content */}
          <div className="text-white w-full md:max-w-2xl">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif font-medium leading-[1.05] tracking-tight mb-4 sm:mb-6"
            >
              Dentistry Done Differently
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="text-base sm:text-lg md:text-xl text-white/80 font-sans mb-6 sm:mb-10 max-w-md font-light leading-relaxed"
            >
              Experience a new standard of dental care. Warm, confident, and beautifully designed for your comfort and wellness.
            </motion.p>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              data-testid="button-book-hero"
              className="group flex items-center gap-0 bg-white text-black rounded-full overflow-hidden hover:bg-gray-100 transition-colors"
            >
              <span className="px-5 sm:px-6 py-3 sm:py-4 font-bold text-xs sm:text-sm uppercase tracking-widest">
                Book Your Appointment
              </span>
              <div className="bg-primary text-white p-3 sm:p-4 h-full flex items-center justify-center group-hover:bg-primary/90 transition-colors">
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
            </motion.button>
          </div>

          {/* Floating Quote Card — hidden on mobile to prevent overflow */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="hidden md:block bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl max-w-xs w-full flex-shrink-0"
          >
            <div className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center mb-6">
              <span className="text-xl font-serif leading-none">"</span>
            </div>

            <p className="text-white font-serif text-xl italic mb-6">
              Excellence Is A Process And Not A Destination.
            </p>

            <div className="flex items-center gap-3">
              <img
                src="/dr-cameron.png"
                alt="Dr. Cameron"
                className="w-10 h-10 rounded-full object-cover grayscale"
              />
              <div className="bg-white text-black px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                Dr. Cameron
                <Check className="w-3 h-3 text-primary" />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
