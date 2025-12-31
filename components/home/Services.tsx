"use client";

import { motion } from "framer-motion";
import { 
  BarChart3, 
  Target, 
  Users2, 
  Lightbulb, 
  ShieldCheck, 
  TrendingUp 
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const services = [
  {
    title: "Strategi Bisnis",
    description: "Analisis mendalam untuk menentukan arah strategis perusahaan Anda menuju profitabilitas.",
    icon: BarChart3,
    color: "bg-blue-500",
  },
  {
    title: "Konsultasi Manajemen",
    description: "Optimasi struktur organisasi dan efisiensi operasional untuk performa maksimal.",
    icon: Users2,
    color: "bg-indigo-500",
  },
  {
    title: "Analisis Pasar",
    description: "Riset pasar komprehensif untuk memahami tren, kompetitor, dan peluang baru.",
    icon: Target,
    color: "bg-cyan-500",
  },
  {
    title: "Inovasi Produk",
    description: "Pendampingan dalam pengembangan produk baru dari ide hingga peluncuran pasar.",
    icon: Lightbulb,
    color: "bg-amber-500",
  },
  {
    title: "Manajemen Risiko",
    description: "Identifikasi dan mitigasi risiko bisnis untuk perlindungan aset jangka panjang.",
    icon: ShieldCheck,
    color: "bg-green-500",
  },
  {
    title: "Pengembangan Digital",
    description: "Transformasi digital untuk memperkuat kehadiran brand Anda di dunia maya.",
    icon: TrendingUp,
    color: "bg-rose-500",
  },
];

export function Services() {
  return (
    <section className="py-32 bg-slate-50">
      <div className="container max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h2 className="text-primary font-bold tracking-widest uppercase text-sm">Layanan Kami</h2>
          <h3 className="text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
            Solusi Komprehensif untuk <br /> Tantangan Bisnis Modern.
          </h3>
          <p className="text-muted-foreground text-lg">
            Kami mengombinasikan data, intuisi, dan pengalaman bertahun-tahun untuk memberikan hasil nyata.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <Card className="h-full border-none shadow-sm hover:shadow-xl transition-all duration-500 group rounded-3xl overflow-hidden bg-background">
                <CardHeader className="pt-10 px-8">
                  <div className={`w-14 h-14 rounded-2xl ${service.color} flex items-center justify-center text-white mb-6 shadow-lg shadow-${service.color.split('-')[1]}-500/30 group-hover:scale-110 transition-transform duration-500`}>
                    <service.icon className="w-8 h-8" />
                  </div>
                  <CardTitle className="text-2xl font-bold">{service.title}</CardTitle>
                  <CardDescription className="text-base pt-2 leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="px-8 pb-10">
                  <button className="text-primary font-bold text-sm inline-flex items-center gap-2 group/btn">
                    Pelajari Selengkapnya 
                    <span className="w-6 h-[2px] bg-primary group-hover/btn:w-10 transition-all duration-300" />
                  </button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
