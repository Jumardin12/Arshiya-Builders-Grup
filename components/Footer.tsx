import Link from "next/link";
import { Logo } from "./Logo";
import { 
  Mail, 
  Phone, 
  MapPin, 
  ArrowUpRight,
  Instagram,
  Facebook,
  Youtube
} from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 py-20 px-4 md:px-8 border-t border-slate-900">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand Column */}
        <div className="space-y-6">
          <Logo className="brightness-150" />
          <p className="text-sm leading-relaxed max-w-xs text-slate-400">
            Partner strategis Anda dalam menghadapi tantangan bisnis yang kompleks. 
            Memberikan solusi konsultasi profesional dengan standar global.
          </p>
          <div className="flex gap-4">
            {[Instagram, Facebook, Youtube].map((Icon, i) => (
              <a 
                key={i} 
                href="#" 
                className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-6">
          <h4 className="text-white font-bold text-lg tracking-tight">Perusahaan</h4>
          <ul className="space-y-4">
            {[
              { name: "Beranda", href: "/" },
              { name: "Layanan", href: "/layanan" },
              { name: "Portfolio", href: "/portfolio" },
              { name: "Tentang Kami", href: "/tentang" },
              { name: "Kontak", href: "/kontak" },
            ].map((link) => (
              <li key={link.name}>
                <Link 
                  href={link.href} 
                  className="hover:text-primary flex items-center gap-1 group transition-colors text-sm font-medium"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div className="space-y-6">
          <h4 className="text-white font-bold text-lg tracking-tight">Layanan Kami</h4>
          <ul className="space-y-4">
            {[
              "Strategi Bisnis",
              "Manajemen Organisasi",
              "Analisis Pasar",
              "Manajemen Risiko",
              "Transformasi Digital",
              "Konsultasi Keuangan"
            ].map((service) => (
              <li key={service} className="hover:text-primary transition-colors cursor-pointer text-sm font-medium">
                {service}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-6">
          <h4 className="text-white font-bold text-lg tracking-tight">Informasi Kontak</h4>
          <ul className="space-y-4">
            <li className="flex gap-4">
              <MapPin className="w-5 h-5 text-primary shrink-0" />
              <span className="text-sm font-medium">
                Jakarta Utama Tower, Lantai 42, Indonesia
              </span>
            </li>
            <li className="flex gap-4 items-center">
              <Phone className="w-5 h-5 text-primary shrink-0" />
              <a href="https://wa.me/6282321987910" className="hover:text-white transition-colors text-sm font-medium">
                +62 823-2198-7910
              </a>
            </li>
            <li className="flex gap-4 items-center">
              <Mail className="w-5 h-5 text-primary shrink-0" />
              <a href="mailto:arsyakifahrobi@gmail.com" className="hover:text-white transition-colors text-sm font-medium italic">
                arsyakifahrobi@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.2em] font-bold">
        <p>© {currentYear} ARSHIYA Professional Consulting. Seluruh hak cipta dilindungi.</p>
        <div className="flex gap-8">
          <Link href="#" className="hover:text-white">Kebijakan Privasi</Link>
          <Link href="#" className="hover:text-white">Syarat & Ketentuan</Link>
        </div>
      </div>
    </footer>
  );
}
