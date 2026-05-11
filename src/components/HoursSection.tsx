import { motion } from "framer-motion";
import { Clock } from "lucide-react";

const schedule = [
  { days: "Monday – Tuesday", hours: "8:00 AM – 5:00 PM" },
  { days: "Wednesday – Thursday", hours: "9:00 AM – 6:00 PM" },
  { days: "Friday – Saturday", hours: "8:00 AM – 3:00 PM" },
];

export function HoursSection() {
  return (
    <section className="bg-[#7B1D1D] text-white py-20 sm:py-24 md:py-32 px-4 sm:px-6 relative overflow-hidden">
      {/* Watermark text */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        aria-hidden="true"
      >
        <span className="text-[18vw] font-black uppercase tracking-tighter text-white/5 whitespace-nowrap leading-none">
          We Are Open
        </span>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center">
        {/* Left: Schedule cards */}
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="uppercase tracking-widest text-sm font-bold text-white/60 mb-4"
          >
            Opening Hours
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium leading-tight mb-8 sm:mb-10"
          >
            We're Here<br />When You Need Us.
          </motion.h2>

          <div className="space-y-3 sm:space-y-4">
            {schedule.map((slot, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-3"
                data-testid={`card-hours-${i}`}
              >
                <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-4 h-4 text-white/70" />
                  </div>
                  <span className="font-medium text-xs sm:text-sm truncate">{slot.days}</span>
                </div>
                <span className="font-bold text-xs sm:text-sm text-white/90 flex-shrink-0">{slot.hours}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right: Photo — hidden on mobile */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl overflow-hidden h-[380px] sm:h-[420px] hidden md:block"
        >
          <img
            src="/happy-patient.png"
            alt="Happy patient"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#7B1D1D]/50 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
