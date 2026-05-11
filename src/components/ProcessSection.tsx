import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Schedule Your First Visit",
    description: "Book online in under 2 minutes. Pick a time that works for you — evenings and weekends available.",
  },
  {
    number: "02",
    title: "Comprehensive Consultation",
    description: "We take X-rays, review your history, and listen carefully before suggesting any treatment.",
  },
  {
    number: "03",
    title: "Personalized Treatment",
    description: "A care plan built specifically for you — with clear costs, timelines, and no surprises.",
  },
  {
    number: "04",
    title: "Ongoing Care & Follow-Up",
    description: "We check in after every procedure and stay by your side throughout your smile journey.",
  },
];

export function ProcessSection() {
  return (
    <section className="bg-[#0F1B2D] text-white py-20 sm:py-24 md:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-24 mb-14 sm:mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-medium leading-[1.1] tracking-tight md:w-1/2"
          >
            From Consultation to Care – A Simpler Smile Journey.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-white/60 text-base sm:text-lg leading-relaxed md:w-1/2 self-end"
          >
            We've simplified every step so you spend less time worrying and more time smiling. Here's what to expect when you choose Brighter.
          </motion.p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-white/10">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              className={`p-6 sm:p-8 border-b border-white/10 lg:border-b-0 lg:border-r lg:last:border-r-0 ${
                i % 2 === 0 ? "sm:border-r sm:border-white/10 lg:border-r-0" : ""
              } ${i >= 2 ? "sm:border-b-0" : ""}`}
            >
              <span className="text-white/30 font-mono text-sm block mb-6">{step.number}</span>
              <h3 className="text-lg sm:text-xl font-serif font-medium mb-3 sm:mb-4 leading-snug">{step.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
