import { motion } from "framer-motion";

export function AboutSection() {
  return (
    <section className="bg-[#7B1D1D] text-white py-20 sm:py-24 md:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8 md:gap-24 mb-16 sm:mb-24">
          <div className="md:w-1/4">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="uppercase tracking-widest text-sm font-bold text-white/80"
            >
              About Brighter
            </motion.p>
          </div>
          <div className="md:w-3/4">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-sans font-light leading-[1.1] tracking-tight"
            >
              From Routine Checkups To Full Smile Makeovers – We're With You{" "}
              <span className="font-serif italic font-medium">Every Step.</span>
            </motion.h2>
          </div>
        </div>

        <div className="border-t border-white/20 pt-12 sm:pt-16 grid grid-cols-1 md:grid-cols-3">
          {/* Column 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col justify-between p-6 sm:p-8 border-b md:border-b-0 md:border-r border-white/20 min-h-[260px] sm:min-h-[300px]"
          >
            <div>
              <span className="text-white/50 font-mono mb-4 block">01</span>
              <h3 className="text-xl sm:text-2xl font-serif mb-4">Experienced Dentists</h3>
              <p className="text-white/70 font-light text-sm sm:text-base">Our team of specialists brings decades of experience to ensure you receive the highest standard of care.</p>
            </div>
            <div className="mt-8 flex justify-end">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <path d="M20 0C25.5 0 30 4.5 30 10C30 15.5 25.5 20 20 20C25.5 20 30 24.5 30 30C30 35.5 25.5 40 20 40C14.5 40 10 35.5 10 30C10 24.5 14.5 20 20 20C14.5 20 10 15.5 10 10C10 4.5 14.5 0 20 0Z" fill="currentColor" fillOpacity="0.5" />
              </svg>
            </div>
          </motion.div>

          {/* Column 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col justify-between p-6 sm:p-8 border-b md:border-b-0 md:border-r border-white/20 min-h-[260px] sm:min-h-[300px]"
          >
            <div>
              <span className="text-white/50 font-mono mb-4 block">02</span>
              <h3 className="text-xl sm:text-2xl font-serif mb-4">Advanced Technology</h3>
              <p className="text-white/70 font-light text-sm sm:text-base">We invest in state-of-the-art equipment to make procedures faster, more comfortable, and highly precise.</p>
            </div>
            <div className="mt-8 flex justify-end">
              <svg width="40" height="20" viewBox="0 0 40 20" fill="none">
                <path d="M40 20C40 8.9543 31.0457 0 20 0C8.9543 0 0 8.9543 0 20H40Z" fill="currentColor" fillOpacity="0.5" />
              </svg>
            </div>
          </motion.div>

          {/* Column 3 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col justify-between p-6 sm:p-8 min-h-[260px] sm:min-h-[300px]"
          >
            <div>
              <span className="text-white/50 font-mono mb-4 block">03</span>
              <h3 className="text-xl sm:text-2xl font-serif mb-4">Flexible Scheduling</h3>
              <p className="text-white/70 font-light text-sm sm:text-base">We value your time. Our flexible hours and streamlined booking process work around your busy lifestyle.</p>
            </div>
            <div className="mt-8 flex justify-end">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <path d="M20 0L22.5 17.5L40 20L22.5 22.5L20 40L17.5 22.5L0 20L17.5 17.5L20 0Z" fill="currentColor" fillOpacity="0.5" />
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
