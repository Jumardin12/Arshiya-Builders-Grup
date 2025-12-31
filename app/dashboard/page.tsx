"use client";

import { useSession, signOut } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { 
  User, 
  LogOut, 
  LayoutDashboard, 
  CreditCard, 
  MessageSquare, 
  Briefcase,
  Plus,
  Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function DashboardPage() {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isPending && !session?.user) {
      router.push("/auth");
    } else if (!isPending && session?.user) {
      setLoading(false);
    }
  }, [session, isPending, router]);

  if (isPending || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <Header />
      
      <div className="pt-32 pb-20">
        <div className="container max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Selamat Datang, {session?.user?.name}</h1>
              <p className="text-muted-foreground">Kelola aktivitas dan layanan profesional Anda.</p>
            </div>
            <Button variant="outline" onClick={() => signOut()} className="rounded-xl font-bold text-destructive hover:bg-destructive/10">
              <LogOut className="mr-2 w-4 h-4" /> Keluar
            </Button>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar Desktop */}
            <Card className="lg:col-span-1 border-none shadow-sm rounded-3xl h-fit">
              <CardContent className="p-4 space-y-2">
                <Button variant="ghost" className="w-full justify-start rounded-xl font-bold bg-primary/10 text-primary">
                  <LayoutDashboard className="mr-3 w-5 h-5" /> Ringkasan
                </Button>
                <Button variant="ghost" className="w-full justify-start rounded-xl font-bold text-muted-foreground">
                  <Briefcase className="mr-3 w-5 h-5" /> Proyek Saya
                </Button>
                <Button variant="ghost" className="w-full justify-start rounded-xl font-bold text-muted-foreground">
                  <CreditCard className="mr-3 w-5 h-5" /> Tagihan
                </Button>
                <Button variant="ghost" className="w-full justify-start rounded-xl font-bold text-muted-foreground">
                  <MessageSquare className="mr-3 w-5 h-5" /> Pesan
                </Button>
              </CardContent>
            </Card>

            {/* Main Content */}
            <div className="lg:col-span-3 space-y-8">
              <div className="grid md:grid-cols-3 gap-6">
                <Card className="border-none shadow-sm rounded-3xl">
                  <CardContent className="p-6">
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Total Proyek</p>
                    <h4 className="text-2xl font-bold">12</h4>
                  </CardContent>
                </Card>
                <Card className="border-none shadow-sm rounded-3xl">
                  <CardContent className="p-6">
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Konsultasi Aktif</p>
                    <h4 className="text-2xl font-bold text-primary">02</h4>
                  </CardContent>
                </Card>
                <Card className="border-none shadow-sm rounded-3xl">
                  <CardContent className="p-6">
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Total Tagihan</p>
                    <h4 className="text-2xl font-bold">Rp 0</h4>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-none shadow-sm rounded-[2rem] overflow-hidden">
                <CardHeader className="bg-white border-b border-slate-100 p-8 flex flex-row items-center justify-between">
                  <CardTitle className="text-xl font-bold">Aktivitas Terakhir</CardTitle>
                  <Button size="sm" className="rounded-xl font-bold">
                    <Plus className="w-4 h-4 mr-2" /> Proyek Baru
                  </Button>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-300">
                      <Briefcase className="w-8 h-8" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">Belum Ada Aktivitas</h4>
                      <p className="text-muted-foreground text-sm max-w-xs mx-auto">Mulai konsultasi pertama Anda hari ini untuk melihat perkembangan bisnis Anda di sini.</p>
                    </div>
                    <Button variant="outline" className="rounded-xl font-bold">Hubungi Konsultan</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
