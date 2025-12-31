"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn, signUp } from "@/lib/auth-client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Loader2, ArrowLeft, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

export default function AuthPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [verificationSent, setVerificationSent] = useState(false);

  async function handleSignUp(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      const { data, error } = await signUp.email({
        name,
        email,
        password,
      });

      if (error) {
        toast.error(error.message || "Gagal membuat akun");
      } else {
        setVerificationSent(true);
      }
    } catch (err) {
      toast.error("Terjadi kesalahan saat pendaftaran");
    } finally {
      setLoading(false);
    }
  }

  async function handleSignIn(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      const { data, error } = await signIn.email({
        email,
        password,
      });

      if (error) {
        toast.error(error.message || "Email atau password salah");
      } else {
        toast.success("Berhasil masuk!");
        router.push("/dashboard");
      }
    } catch (err) {
      toast.error("Terjadi kesalahan saat masuk");
    } finally {
      setLoading(false);
    }
  }

  if (verificationSent) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
        <Card className="w-full max-w-md border-none shadow-2xl rounded-3xl p-4">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-6">
              <Mail className="w-8 h-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl font-bold">Periksa Email Anda</CardTitle>
            <CardDescription className="text-base pt-2">
              Kami telah mengirimkan tautan verifikasi ke email Anda. Silakan klik tautan tersebut untuk mengaktifkan akun.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-4">
            <Button variant="outline" className="w-full h-12 rounded-xl font-bold" onClick={() => setVerificationSent(false)}>
              Kembali ke Login
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 translate-x-1/4 z-0" />
      
      <Link href="/" className="absolute top-10 left-10 flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-primary transition-colors z-10">
        <ArrowLeft className="w-4 h-4" /> Kembali ke Beranda
      </Link>

      <div className="w-full max-w-md z-10">
        <div className="text-center mb-8 space-y-2">
          <div className="mx-auto w-14 h-14 bg-primary rounded-2xl flex items-center justify-center shadow-xl shadow-primary/20 mb-4">
            <ShieldCheck className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Portal Klien</h1>
          <p className="text-muted-foreground">Kelola konsultasi dan proyek Anda secara profesional.</p>
        </div>

        <Card className="border-none shadow-2xl rounded-[2rem] overflow-hidden">
          <CardContent className="p-8">
            <Tabs defaultValue="signin" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8 bg-slate-100 p-1 rounded-2xl h-14">
                <TabsTrigger value="signin" className="rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-sm font-bold">Masuk</TabsTrigger>
                <TabsTrigger value="signup" className="rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-sm font-bold">Daftar</TabsTrigger>
              </TabsList>

              <TabsContent value="signin">
                <form onSubmit={handleSignIn} className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="signin-email">Email Bisnis</Label>
                    <Input id="signin-email" name="email" type="email" placeholder="name@company.com" required className="h-12 rounded-xl bg-slate-50 border-none" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="signin-password">Password</Label>
                      <button type="button" className="text-xs font-bold text-primary hover:underline">Lupa Password?</button>
                    </div>
                    <Input id="signin-password" name="password" type="password" placeholder="••••••••" required className="h-12 rounded-xl bg-slate-50 border-none" />
                  </div>
                  <Button type="submit" disabled={loading} className="w-full h-12 rounded-xl font-bold shadow-lg shadow-primary/20 mt-4">
                    {loading ? <Loader2 className="animate-spin" /> : "Masuk ke Dashboard"}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="signup">
                <form onSubmit={handleSignUp} className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="signup-name">Nama Lengkap</Label>
                    <Input id="signup-name" name="name" placeholder="John Doe" required className="h-12 rounded-xl bg-slate-50 border-none" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-email">Email Bisnis</Label>
                    <Input id="signup-email" name="email" type="email" placeholder="name@company.com" required className="h-12 rounded-xl bg-slate-50 border-none" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-password">Password</Label>
                    <Input id="signup-password" name="password" type="password" placeholder="Minimal 8 karakter" minLength={8} required className="h-12 rounded-xl bg-slate-50 border-none" />
                  </div>
                  <Button type="submit" disabled={loading} className="w-full h-12 rounded-xl font-bold shadow-lg shadow-primary/20 mt-4">
                    {loading ? <Loader2 className="animate-spin" /> : "Buat Akun Baru"}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
        
        <p className="text-center mt-8 text-xs text-muted-foreground">
          Dengan melanjutkan, Anda menyetujui <Link href="#" className="underline">Syarat & Ketentuan</Link> serta <Link href="#" className="underline">Kebijakan Privasi</Link> kami.
        </p>
      </div>
    </div>
  );
}
