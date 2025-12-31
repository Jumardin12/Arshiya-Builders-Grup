"use client";

import { motion } from "framer-motion";

const stats = [
  { label: "Proyek Selesai", value: "2.5K+", suffix: "" },
  { label: "Kepuasan Klien", value: "99", suffix: "%" },
  { label: "Tahun Pengalaman", value: "15", suffix: "+" },
  { label: "Tim Ahli", value: "40", suffix: "+" },
];

export function Stats() {
  return (
    <section className="py-20 bg-primary">
      <div className="container max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center space-y-2"
            >
              <h3 className="text-4xl lg:text-5xl font-extrabold text-primary-foreground tracking-tighter">
                {stat.value}{stat.suffix}
              </h3>
              <p className="text-primary-foreground/70 text-sm font-medium uppercase tracking-widest">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
