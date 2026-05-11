import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const categories = ["All", "Dentist", "Surgeon", "Patient Support"];

const team = [
  {
    name: "Dr. Sarah Mitchell",
    title: "Lead Cosmetic Dentist",
    department: "Head of Department",
    category: "Dentist",
    rating: 4.8,
    image: "/doctor-sarah.png",
  },
  {
    name: "Dr. James Park",
    title: "Oral & Maxillofacial Surgeon",
    department: "Head of Department",
    category: "Surgeon",
    rating: 4.9,
    image: "/doctor-james.png",
  },
  {
    name: "Dr. Emma Rodriguez",
    title: "General & Preventive Dentist",
    department: "Senior Practitioner",
    category: "Dentist",
    rating: 4.7,
    image: "/doctor-emma.png",
  },
  {
    name: "Dr. Michael Chen",
    title: "Patient Care Coordinator",
    department: "Head of Department",
    category: "Patient Support",
    rating: 4.9,
    image: "/doctor-michael.png",
  },
];

function StarRating({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const partial = rating - full;
  return (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className="w-3.5 h-3.5"
          fill={i < full ? "#F59E0B" : i === full && partial > 0 ? "#F59E0B" : "none"}
          stroke={i < full || (i === full && partial > 0) ? "#F59E0B" : "#D1D5DB"}
          strokeWidth={1.5}
        />
      ))}
      <span className="text-xs text-gray-500 ml-1">{rating}</span>
    </div>
  );
}

export function TeamSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const scrollRef = useRef<HTMLDivElement>(null);

  const filtered = activeCategory === "All" ? team : team.filter((m) => m.category === activeCategory);

  const scroll = (dir: "left" | "right") => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir === "left" ? -300 : 300, behavior: "smooth" });
    }
  };

  return (
    <section className="bg-gradient-to-b from-white to-gray-50 py-20 sm:py-24 md:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header controls */}
        <div className="flex flex-col gap-5 mb-10 sm:mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-serif font-medium text-[#0F1B2D]"
            >
              Meet Our Specialists
            </motion.h2>

            {/* Navigation arrows */}
            <div className="flex gap-2 self-start sm:self-auto">
              <button
                onClick={() => scroll("left")}
                data-testid="button-team-scroll-left"
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => scroll("right")}
                data-testid="button-team-scroll-right"
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Filter tabs — scrollable on mobile */}
          <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                data-testid={`filter-tab-${cat.toLowerCase().replace(" ", "-")}`}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-[#0F1B2D] text-white"
                    : "bg-white border border-gray-200 text-gray-600 hover:border-gray-400"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Cards — near full-width on mobile */}
        <div
          ref={scrollRef}
          className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 snap-x snap-mandatory"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {filtered.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              data-testid={`card-team-${i}`}
              className="min-w-[80vw] sm:min-w-[260px] max-w-[320px] bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex-shrink-0 group hover:shadow-md transition-shadow snap-start"
            >
              <div className="h-52 overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#C0392B] mb-2 block">
                  {member.department}
                </span>
                <h3 className="text-base font-bold text-[#0F1B2D] mb-1">{member.name}</h3>
                <p className="text-sm text-gray-500 mb-3">{member.title}</p>
                <StarRating rating={member.rating} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
