import { Star, Quote, CheckCircle2 } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const testimonials = [
  {
    name: 'Bapak Budi Santoso',
    role: 'Pemilik Rumah di Jakarta Utara',
    content: 'Puas sekali dengan hasil pemasangan kanopinya. Tukangnya sopan, pengerjaannya rapi, dan harganya sangat bersaing. Arshiya Builders benar-benar profesional.',
    rating: 5,
  },
  {
    name: 'Ibu Siti Aminah',
    role: 'Pemilik Rumah di Kelapa Gading',
    content: 'Awalnya ragu panggil tukang online, tapi ternyata Arshiya Builders Grup sangat amanah. Listrik rumah yang sering jepret langsung beres ditangani teknisinya.',
    rating: 5,
  },
  {
    name: 'Bapak Andi Wijaya',
    role: 'Pemilik Kost di Sunter',
    content: 'Renovasi kamar mandi kost saya selesai tepat waktu. Koordinasi dengan mandornya gampang dan hasil akhirnya sesuai ekspektasi. Mantap!',
    rating: 5,
  },
  {
    name: 'Ibu Linda Wati',
    role: 'Pemilik Rumah di Cilincing',
    content: 'Pipa air yang bocor selama berminggu-minggu akhirnya sembuh setelah diperbaiki tim Arshiya. Kerjaannya cepat dan tidak berantakan.',
    rating: 5,
  },
  {
    name: 'Bapak Hendra',
    role: 'Pemilik Ruko di Rorotan',
    content: 'Pasang atap spandek untuk gudang hasilnya memuaskan. Material yang digunakan berkualitas dan teknisinya sangat teliti.',
    rating: 5,
  },
  {
    name: 'Ibu Maya',
    role: 'Pemilik Hunian di Marunda',
    content: 'Layanan instalasi lampu gantungnya sangat rapi. Teknisi datang tepat waktu dan ramah. Terima kasih banyak!',
    rating: 5,
  },
]

export default function TestimoniPage() {
  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="bg-slate-950 py-24 text-white text-center">
        <div className="container px-4 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-6">Suara <span className="text-primary">Pelanggan</span></h1>
          <p className="text-xl text-slate-400">
            Kepercayaan pelanggan adalah aset terbesar kami. Berikut adalah testimoni jujur dari mereka yang telah menggunakan jasa kami.
          </p>
        </div>
      </section>

      {/* Stats Summary */}
      <section className="py-12 bg-primary text-white font-black uppercase tracking-widest text-xs">
        <div className="container px-4 flex flex-wrap justify-center gap-12 md:gap-24">
          <div className="flex items-center gap-3">
            <span className="text-3xl">500+</span>
            <span>Proyek Selesai</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-3xl">4.9/5</span>
            <span>Rating Kepuasan</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-3xl">100%</span>
            <span>Garansi Kualitas</span>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-24 container px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="group bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 relative transition-all hover:shadow-2xl duration-500">
              <Quote className="h-12 w-12 text-slate-50 absolute top-8 right-8 group-hover:text-primary/10 transition-colors" />
              
              <div className="flex gap-1 mb-6 text-primary">
                {Array.from({ length: t.rating }).map((_, star) => (
                  <Star key={star} className="h-4 w-4 fill-current" />
                ))}
              </div>
              
              <p className="text-lg text-slate-600 mb-10 leading-relaxed relative z-10 font-medium">
                "{t.content}"
              </p>
              
              <div className="flex items-center gap-5 border-t border-slate-50 pt-8">
                <div className="h-14 w-14 rounded-2xl bg-slate-900 flex items-center justify-center font-black text-primary text-xl shadow-lg">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-black text-slate-900 tracking-tight">{t.name}</p>
                    <CheckCircle2 className="h-4 w-4 text-primary fill-primary/10" />
                  </div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 container px-4 mb-24">
        <div className="bg-slate-50 rounded-[3rem] p-12 md:p-20 text-center border border-slate-100">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter mb-6">Siap Menjadi Pelanggan Puas Berikutnya?</h2>
          <p className="text-slate-500 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
            Biarkan kami menangani perbaikan rumah Anda dengan standar yang sama seperti para pelanggan di atas. Konsultasikan kebutuhan Anda gratis hari ini.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-5">
            <Button size="lg" className="rounded-full h-14 px-10 font-black shadow-xl shadow-primary/30" asChild>
              <Link href="/layanan#pesan">MULAI PESAN JASA</Link>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full h-14 px-10 font-black border-slate-200" asChild>
              <Link href="https://wa.me/6282321987910" target="_blank">CHAT WHATSAPP</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
