"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ExternalLink, Tag } from "lucide-react";

interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
}

export default function PortfolioPage() {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    async function fetchPortfolio() {
      try {
        const res = await fetch("/api/portfolio");
        const data = await res.json();
        setItems(data);
      } catch (err) {
        console.error("Failed to fetch portfolio:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchPortfolio();
  }, []);

  const categories = ["All", ...new Set(items.map(i => i.category))];
  const filteredItems = filter === "All" ? items : items.filter(i => i.category === filter);

  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      <section className="pt-40 pb-20 bg-slate-50">
        <div className="container max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-foreground">
              Jejak <span className="text-primary italic">Prestasi</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Kumpulan proyek strategis yang telah kami selesaikan dengan hasil yang melampaui ekspektasi.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container max-w-7xl mx-auto px-6">
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
                  filter === cat 
                  ? "bg-primary text-white shadow-lg shadow-primary/20 scale-105" 
                  : "bg-slate-100 text-muted-foreground hover:bg-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map(i => (
                <div key={i} className="aspect-[4/3] rounded-[2.5rem] bg-slate-100 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredItems.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="group relative rounded-[2.5rem] overflow-hidden aspect-[4/3] cursor-pointer"
                >
                  <img 
                    src={item.imageUrl} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  
                  <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-primary bg-white/10 backdrop-blur-md px-3 py-1 rounded-full w-fit mb-3">
                      <Tag className="w-3 h-3" /> {item.category}
                    </span>
                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-white/60 text-xs line-clamp-2">{item.description}</p>
                    <div className="mt-4 pt-4 border-t border-white/10 flex justify-end">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-primary transform scale-0 group-hover:scale-100 transition-transform duration-500">
                        <ExternalLink className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {!loading && filteredItems.length === 0 && (
            <div className="text-center py-20 text-muted-foreground">
              Belum ada proyek dalam kategori ini.
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
