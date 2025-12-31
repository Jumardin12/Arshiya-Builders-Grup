import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send,
  MessageCircle
} from "lucide-react";
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";

export default function KontakPage() {
  return (
    <main className="pt-32 pb-24">
      <div className="container mx-auto px-4 md:px-8">
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20 transition-colors px-4 py-1">
            Hubungi Kami
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Kami Siap Membantu <br />
            <span className="text-primary">Kapan Saja</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Ada pertanyaan atau ingin menjadwalkan survey lokasi? Tim kami siap memberikan respon cepat dan solusi terbaik untuk rumah Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info Cards */}
          <div className="space-y-6">
            <Card className="border-none shadow-lg bg-slate-900 text-white overflow-hidden group">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="bg-primary/20 p-3 rounded-xl group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-lg">Telepon / WhatsApp</CardTitle>
                  <p className="text-slate-400 text-sm">Respon cepat via WA</p>
                </div>
              </CardHeader>
              <CardContent>
                <a href="https://wa.me/6282321987910" className="text-xl font-bold hover:text-primary transition-colors">
                  +62 823-2198-7910
                </a>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg overflow-hidden group">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-xl group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-lg">Email Resmi</CardTitle>
                  <p className="text-muted-foreground text-sm">Kirim penawaran/kerjasama</p>
                </div>
              </CardHeader>
              <CardContent>
                <a href="mailto:arsyakifahrobi@gmail.com" className="text-lg font-bold hover:text-primary transition-colors">
                  arsyakifahrobi@gmail.com
                </a>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg overflow-hidden group">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-xl group-hover:scale-110 transition-transform">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-lg">Jam Operasional</CardTitle>
                  <p className="text-muted-foreground text-sm">Senin - Minggu</p>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>Senin - Sabtu:</span>
                    <span className="font-bold">08:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Minggu:</span>
                    <span className="font-bold text-primary italic">Hanya Janji Temu</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Map and Form Section */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="border-none shadow-xl overflow-hidden h-full flex flex-col">
              <div className="bg-muted p-6 border-b">
                <div className="flex items-center gap-2 text-primary font-bold mb-1">
                  <MapPin className="w-5 h-5" />
                  <span>Lokasi Kantor & Workshop</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Jl. Malaka Jaya Utama A No.41, RT.1/RW.011, Rorotan, Cilincing, Jakarta Utara
                </p>
              </div>
              <div className="flex-grow min-h-[400px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3967.0428414539145!2d106.944376510793!3d-6.124955793836374!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6a20242207908f%3A0xe5497b779a5e8c95!2sJl.%20Malaka%20Jaya%20Utama%20A%20No.41%2C%20RT.1%2FRW.11%2C%20Rorotan%2C%20Kec.%20Cilincing%2C%20Jkt%20Utara%2C%20Daerah%20Khusus%20Ibukota%20Jakarta%2014140!5e0!3m2!1sid!2sid!4v1716911245678!5m2!1sid!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Maps Arshiya Builders"
                ></iframe>
              </div>
            </Card>

            <div className="bg-primary text-primary-foreground p-8 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">Butuh Respon Instan?</h3>
                <p className="opacity-90">Hubungi kami melalui WhatsApp untuk konsultasi lebih cepat.</p>
              </div>
              <Button size="lg" variant="secondary" className="rounded-full px-8 py-6 text-lg font-bold shadow-lg group" asChild>
                <a href="https://wa.me/6282321987910">
                  <MessageCircle className="mr-2 w-6 h-6 group-hover:scale-110 transition-transform" /> 
                  Buka WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
