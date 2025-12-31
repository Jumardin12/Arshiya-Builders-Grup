"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Mail, Phone, MapPin, Send, Loader2 } from "lucide-react";

export function ContactForm() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("Gagal mengirim pesan");

      toast.success("Pesan terkirim! Kami akan segera menghubungi Anda.");
      (e.target as HTMLFormElement).reset();
    } catch (error) {
      toast.error("Terjadi kesalahan. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="py-24 bg-background">
      <div className="container max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="space-y-6">
              <h2 className="text-primary font-bold tracking-widest uppercase text-sm">Hubungi Kami</h2>
              <h3 className="text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
                Mari Diskusikan <br /> Masa Depan Bisnis Anda.
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Kami siap mendengarkan tantangan Anda dan memberikan solusi yang tepat sasaran.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Email Kami</h4>
                  <p className="text-muted-foreground italic">arsyakifahrobi@gmail.com</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Telepon</h4>
                  <p className="text-muted-foreground">+62 823-2198-7910</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Kantor Pusat</h4>
                  <p className="text-muted-foreground">Jakarta Utama, Indonesia</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-50 p-8 lg:p-12 rounded-[2.5rem] border border-border"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Nama Lengkap</Label>
                  <Input id="name" name="name" placeholder="John Doe" required className="bg-background rounded-xl border-none h-12 shadow-sm" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Alamat Email</Label>
                  <Input id="email" name="email" type="email" placeholder="john@example.com" required className="bg-background rounded-xl border-none h-12 shadow-sm" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subjek</Label>
                <Input id="subject" name="subject" placeholder="Ingin Konsultasi Strategi" required className="bg-background rounded-xl border-none h-12 shadow-sm" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Pesan Anda</Label>
                <Textarea id="message" name="message" placeholder="Tuliskan tantangan bisnis Anda di sini..." required className="bg-background rounded-xl border-none min-h-[150px] shadow-sm" />
              </div>
              <Button type="submit" disabled={loading} className="w-full h-14 rounded-xl text-lg font-bold shadow-lg shadow-primary/20">
                {loading ? (
                  <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Mengirim...</>
                ) : (
                  <><Send className="mr-2 h-5 w-5" /> Kirim Pesan</>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
