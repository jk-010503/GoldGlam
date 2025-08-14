import { useState, useEffect } from "react";
import { FaQuoteLeft } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

export default function Testimonials() {
  const reviews = [
    { text: "Absolutely gorgeous design! My mom loved it. Great packaging and on-time delivery.", name: "Kavya, Hyderabad" },
    { text: "I wear the gold ring every day and still get compliments. Loved the quality!", name: "Aditi, Pune" },
    { text: "Better than expected! Looked exactly like the photo. Will order again soon.", name: "Riya, Delhi" },
    { text: "The bangles are stunning! They sparkle beautifully under light.", name: "Neha, Mumbai" },
    { text: "Elegant, timeless, and worth every penny. Superb craftsmanship.", name: "Sanya, Bengaluru" },
    { text: "Fast delivery and the necklace was even better in person.", name: "Priya, Chennai" },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % reviews.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [reviews.length]);

  return (
    <section className="bg-gradient-to-b from-white to-[#f0deb3] py-6 px-6">
      <h2 className="text-center text-4xl font-display font-bold text-black mb-12">
        What Our Customers Say
      </h2>

      <div className="relative max-w-2xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            className="bg-[#e0a113]/70 p-8 rounded-2xl shadow-lg border border-[#FFD700]/30 text-center"
          >
            <FaQuoteLeft className="text-[#593f02] text-4xl mx-auto mb-6 opacity-70" />
            <p className="italic text-[#593f02] leading-relaxed text-lg">
              “{reviews[current].text}”
            </p>
            <p className="mt-6 font-semibold text-[#593f02] text-sm tracking-wide">
              – {reviews[current].name}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-6 gap-2">
          {reviews.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                current === index ? "bg-[#593f02] w-5" : "bg-[#E6C200]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
