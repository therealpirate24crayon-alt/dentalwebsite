import { motion } from "framer-motion";

const photos = [
  "/doctor-sarah.png",
  "/doctor-james.png",
  "/doctor-emma.png",
];

const marqueeWords = [
  "BRIGHTER SMILES", "·", "PREMIUM CARE", "·", "EXPERT DENTISTS",
  "·", "STATE OF THE ART", "·", "GENTLE TOUCH", "·", "TRUSTED SINCE 2010", "·",
];

export function VisualSection() {
  const repeated = [...marqueeWords, ...marqueeWords];

  return (
    <section className="bg-[#E8F4FD] py-20 sm:py-24 md:py-32 overflow-hidden">

      {/* Mobile layout: stacked */}
      <div className="md:hidden px-6 flex flex-col items-center gap-8 mb-12">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-serif font-medium text-[#0F1B2D] text-center leading-tight"
        >
          Expert Care for<br />Everyday Smiles
        </motion.p>

        {/* Stacked photos — smaller on mobile */}
        <div className="relative w-[180px] h-[230px] sm:w-[220px] sm:h-[280px]">
          {photos.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, rotate: 0, y: 20 }}
              whileInView={{
                opacity: 1,
                rotate: i === 0 ? -6 : i === 1 ? 3 : 0,
                y: i * -8,
              }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6, ease: "easeOut" }}
              className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl"
              style={{ zIndex: photos.length - i }}
            >
              <img src={src} alt={`Team photo ${i + 1}`} className="w-full h-full object-cover" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Desktop layout: side-by-side */}
      <div className="hidden md:flex max-w-7xl mx-auto px-6 items-center justify-center gap-12 mb-16">
        {/* Left text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-right"
        >
          <p className="text-5xl lg:text-7xl font-serif font-medium text-[#0F1B2D] leading-tight">
            Expert<br />Care for
          </p>
        </motion.div>

        {/* Center stacked photos */}
        <div className="relative w-[220px] h-[280px] flex-shrink-0">
          {photos.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, rotate: 0, y: 20 }}
              whileInView={{
                opacity: 1,
                rotate: i === 0 ? -6 : i === 1 ? 3 : 0,
                y: i * -8,
              }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6, ease: "easeOut" }}
              className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl"
              style={{ zIndex: photos.length - i }}
            >
              <img src={src} alt={`Team photo ${i + 1}`} className="w-full h-full object-cover" />
            </motion.div>
          ))}
        </div>

        {/* Right text */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-left"
        >
          <p className="text-5xl lg:text-7xl font-serif font-medium text-[#0F1B2D] leading-tight">
            Everyday<br />Smiles
          </p>
        </motion.div>
      </div>

      {/* Marquee strip */}
      <div className="border-t border-b border-[#0F1B2D]/10 py-4 overflow-hidden">
        <div
          className="flex whitespace-nowrap gap-8"
          style={{ animation: "marquee 30s linear infinite" }}
        >
          {repeated.map((word, i) => (
            <span
              key={i}
              className="text-xs sm:text-sm font-bold tracking-[0.15em] sm:tracking-[0.2em] text-[#0F1B2D]/60 uppercase flex-shrink-0"
            >
              {word}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
