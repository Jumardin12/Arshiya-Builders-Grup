import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2 group ${className}`}>
      <div className="bg-primary p-2 rounded-xl shadow-lg shadow-primary/20 group-hover:scale-105 transition-all duration-300">
        <ShieldCheck className="w-6 h-6 text-primary-foreground" />
      </div>
      <div className="flex flex-col">
        <span className="font-bold text-xl leading-tight tracking-tight text-foreground">
          ARSHIYA
        </span>
        <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-primary leading-none">
          Professional Consulting
        </span>
      </div>
    </Link>
  );
}
