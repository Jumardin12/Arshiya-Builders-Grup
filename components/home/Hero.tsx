"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronRight, Play } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-background">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 translate-x-1/4 z-0" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl z-0" />
      
      <div className="container max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Trusted Professional Consulting
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.1]">
            Transform Your <br />
            <span className="text-primary italic">Vision</span> Into <br />
            Reality.
          </h1>
          
          <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
            Kami memberikan solusi strategis dan konsultasi profesional yang terukur untuk membantu bisnis Anda tumbuh secara eksponensial di era digital.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Button asChild size="lg" className="rounded-xl px-8 h-14 text-base font-semibold shadow-xl shadow-primary/20">
              <Link href="/kontak">
                Mulai Konsultasi <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="rounded-xl px-8 h-14 text-base font-semibold border-2">
              <Play className="mr-2 w-4 h-4 fill-current" /> Lihat Video
            </Button>
          </div>
          
          <div className="flex items-center gap-8 pt-8 border-t border-border">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-slate-200" />
              ))}
              <div className="w-10 h-10 rounded-full border-2 border-background bg-primary flex items-center justify-center text-[10px] text-primary-foreground font-bold">
                500+
              </div>
            </div>
            <div className="text-sm">
              <p className="font-bold text-foreground">Dipercayai oleh 500+ Perusahaan</p>
              <p className="text-muted-foreground text-xs italic">Rating 4.9/5 dari klien kami</p>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative lg:block hidden"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-background">
            <img 
              src="https://images.unsplash.com/photo-1600880212340-02d956ea3a8a?q=80&w=2070&auto=format&fit=crop" 
              alt="Consulting Professional" 
              className="w-full h-[600px] object-cover"
            />
          </div>
          
          {/* Floating Cards */}
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -left-10 z-20 bg-background p-6 rounded-2xl shadow-xl border border-border max-w-[200px]"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <ChevronRight className="w-6 h-6 text-green-600" />
              </div>
              <div className="font-bold text-lg">+98%</div>
            </div>
            <p className="text-xs text-muted-foreground font-medium">Peningkatan efisiensi operasional klien kami.</p>
          </motion.div>
          
          <motion.div 
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-10 -right-10 z-20 bg-primary p-6 rounded-2xl shadow-xl max-w-[220px] text-primary-foreground"
          >
            <h4 className="font-bold mb-1">Strategi Global</h4>
            <p className="text-[10px] opacity-80 leading-relaxed italic">
              "Pendekatan Arshiya mengubah cara kami melihat pasar internasional secara drastis."
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
