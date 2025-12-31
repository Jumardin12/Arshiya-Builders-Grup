import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { 
  Wrench, 
  Zap, 
  Home, 
  Droplets, 
  ArrowRight,
  ShieldCheck,
  Check
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const services = [
  {
    title: "Kanopi & Konstruksi Besi",
    desc: "Pembuatan kanopi minimalis, pagar, teralis, hingga tangga putar dengan material berkualitas dan finishing rapi.",
    image: "https://images.unsplash.com/photo-1629920759470-c6911363e2a5?q=80&w=1000",
    icon: <Wrench className="w-6 h-6" />,
    features: ["Besi Hollow SNI", "Atap Polycarbonate/Galvalum", "Cat Anti Karat", "Garansi Las"],
    price: "Mulai Rp 450rb/m2"
  },
  {
    title: "Instalasi & Perbaikan Listrik",
    desc: "Layanan tukang listrik profesional untuk instalasi titik baru, perbaikan konsleting, hingga pemasangan panel.",
    image: "https://images.unsplash.com/photo-1606383446705-bf4d88a741fd?q=80&w=1000",
    icon: <Zap className="w-6 h-6" />,
    features: ["Instalasi Kabel Standar PLN", "Pemasangan Saklar/Stop Kontak", "Cek Beban Listrik", "Layanan Darurat 24 Jam"],
    price: "Mulai Rp 150rb/titik"
  },
  {
    title: "Renovasi Rumah & Bangunan",
    desc: "Renovasi skala kecil hingga besar. Pengecatan, pasang keramik, sekat ruangan, hingga renovasi fasad rumah.",
    image: "https://images.unsplash.com/photo-1702392183172-17fdef8002b4?q=80&w=1000",
    icon: <Home className="w-6 h-6" />,
    features: ["Cat Interior/Eksterior", "Pasang Keramik/Granit", "Plafon Gypsum", "Sistem Borongan/Harian"],
    price: "Konsultasi Gratis"
  },
  {
    title: "Plumbing & Atap Bocor",
    desc: "Solusi tuntas untuk masalah saluran air mampet, instalasi pipa baru, hingga perbaikan atap yang bocor.",
    image: "https://images.unsplash.com/photo-1658124927528-dbc376bd1faa?q=80&w=1000",
    icon: <Droplets className="w-6 h-6" />,
    features: ["Deteksi Kebocoran Pipa", "Pasang Tandon Air", "Perbaikan Genteng/Seng", "Waterproofing Atap"],
    price: "Mulai Rp 200rb"
  }
];

export default function LayananPage() {
  return (
    <main className="pt-32 pb-24">
      <div className="container mx-auto px-4 md:px-8">
        {/* Header Section */}
        <div className="max-w-3xl mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
            Solusi Terintegrasi
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Layanan Profesional Untuk <br />
            <span className="text-primary">Hunian Anda</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Kami menyediakan berbagai jasa perbaikan dan konstruksi dengan standar kualitas tinggi 
            untuk memastikan rumah Anda tetap nyaman dan aman.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {services.map((service, i) => (
            <Card key={i} className="overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-300 group flex flex-col h-full">
              <div className="relative h-72 w-full overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md p-3 rounded-xl shadow-lg">
                  {service.icon}
                </div>
              </div>
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <CardTitle className="text-2xl font-bold">{service.title}</CardTitle>
                </div>
                <CardDescription className="text-base leading-relaxed">
                  {service.desc}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="space-y-3">
                  <p className="font-semibold text-sm uppercase tracking-wider text-primary">Fitur Unggulan:</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {service.features.map((feature, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Check className="w-4 h-4 text-green-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
              <CardFooter className="bg-muted/30 p-6 flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Estimasi Harga</p>
                  <p className="text-lg font-bold text-primary">{service.price}</p>
                </div>
                <Button size="sm" variant="default" className="rounded-full shadow-lg" asChild>
                  <a href={`https://wa.me/6282321987910?text=Halo Arshiya Builders, saya tertarik dengan layanan ${service.title}`}>
                    Pesan Jasa <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Quality Commitment */}
        <div className="bg-primary/5 rounded-3xl p-8 md:p-12 border border-primary/20 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <div>
              <h2 className="text-3xl font-bold mb-6">Komitmen Kualitas Kami</h2>
              <div className="space-y-6">
                {[
                  {
                    title: "Bahan SNI",
                    desc: "Hanya menggunakan material dengan standar nasional untuk ketahanan jangka panjang."
                  },
                  {
                    title: "Transparansi Biaya",
                    desc: "Tidak ada biaya tersembunyi. Semua estimasi diberikan secara rinci sebelum pengerjaan."
                  },
                  {
                    title: "Pembersihan Lokasi",
                    desc: "Kami pastikan area kerja kembali bersih setelah proyek selesai dilakukan."
                  }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="mt-1 bg-primary/20 p-2 rounded-lg h-fit">
                      <ShieldCheck className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{item.title}</h4>
                      <p className="text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-center">
              <div className="bg-white p-8 rounded-2xl shadow-2xl text-center max-w-sm border border-primary/10">
                <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                   <Wrench className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Butuh Pekerjaan Kustom?</h3>
                <p className="text-muted-foreground mb-8">
                  Punya proyek khusus yang tidak ada di daftar? Jangan ragu untuk mendiskusikannya dengan tim ahli kami.
                </p>
                <Button className="w-full rounded-full py-6 text-lg" asChild>
                  <a href="https://wa.me/6282321987910">Hubungi Kami</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
