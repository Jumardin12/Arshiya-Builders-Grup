"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Global Expansion Strategy",
    category: "Corporate Strategy",
    image: "https://images.unsplash.com/photo-1606836591695-4d58a73eba1e?q=80&w=1080&auto=format&fit=crop",
    client: "TechCorp Global",
  },
  {
    title: "Digital Transformation",
    category: "Digital Consulting",
    image: "https://images.unsplash.com/photo-1700809888987-cf2b29ecbd2c?q=80&w=1080&auto=format&fit=crop",
    client: "EcoBuild Industries",
  },
  {
    title: "Risk Management Optimization",
    category: "Financial Risk",
    image: "https://images.unsplash.com/photo-1666718622537-6748ca5322e2?q=80&w=1080&auto=format&fit=crop",
    client: "Pacific Bank",
  },
  {
    title: "Organizational Restructuring",
    category: "Management",
    image: "https://images.unsplash.com/photo-1646215993365-125e6428e1dc?q=80&w=1080&auto=format&fit=crop",
    client: "Innovate Group",
  },
];

export function Portfolio() {
  return (
    <section className="py-32 bg-background overflow-hidden">
      <div className="container max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div className="space-y-4 max-w-2xl">
            <h2 className="text-primary font-bold tracking-widest uppercase text-sm">Portfolio Proyek</h2>
            <h3 className="text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              Jejak Keberhasilan <br /> Bersama Mitra Kami.
            </h3>
          </div>
          <button className="px-8 py-4 border-2 border-primary text-primary font-bold rounded-xl hover:bg-primary hover:text-white transition-all duration-300">
            Lihat Semua Proyek
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative rounded-[2.5rem] overflow-hidden aspect-[4/3] cursor-pointer"
            >
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
              
              <div className="absolute bottom-0 left-0 right-0 p-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex justify-between items-end">
                  <div className="space-y-2">
                    <span className="text-primary font-bold text-xs uppercase tracking-widest bg-white/10 backdrop-blur-md px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                    <h4 className="text-2xl font-bold text-white leading-tight">
                      {project.title}
                    </h4>
                    <p className="text-white/60 text-sm font-medium">Klien: {project.client}</p>
                  </div>
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary rotate-45 group-hover:rotate-0 transition-transform duration-500">
                    <ExternalLink className="w-6 h-6" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
