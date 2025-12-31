"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";
import Link from "next/link";

export function CTA() {
  return (
    <section className="py-20">
      <div className="container max-w-7xl mx-auto px-6">
        <div className="bg-primary rounded-[3rem] p-12 lg:p-24 relative overflow-hidden shadow-2xl shadow-primary/30">
          {/* Decorative Circles */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative z-10 max-w-3xl mx-auto text-center space-y-10">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl lg:text-6xl font-bold tracking-tight text-primary-foreground leading-tight"
            >
              Siap Memulai Perjalanan <br /> Sukses Anda?
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="text-primary-foreground/80 text-lg lg:text-xl leading-relaxed"
            >
              Jangan biarkan peluang terlewatkan. Hubungi kami hari ini untuk konsultasi strategis pertama Anda tanpa biaya.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="flex flex-wrap justify-center gap-6"
            >
              <Button asChild size="lg" variant="secondary" className="rounded-2xl px-10 h-16 text-lg font-bold shadow-xl">
                <Link href="/kontak">
                  Hubungi Kami <Send className="ml-3 w-5 h-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="rounded-2xl px-10 h-16 text-lg font-bold bg-transparent text-white border-white/20 hover:bg-white/10">
                Layanan Kami
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
