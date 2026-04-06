import { Metadata } from "next"
import Image from "next/image"
import { CheckCircle2, Trophy, Users, ShieldCheck } from "lucide-react"
import { collection, getDocs } from "firebase/firestore"
import { db } from "@/lib/firebase"

export const metadata: Metadata = {
  title: "Hakkımızda | EndüstriPro",
  description: "EndüstriPro, tarihçemiz, misyonumuz ve deneyimli kaynak ve boru uzmanları ekibimiz hakkında detaylı bilgi edinin.",
}

export const dynamic = 'force-dynamic'

export default async function AboutPage() {
  const settingsSnap = await getDocs(collection(db, 'settings'))
  const settings = settingsSnap.empty ? null : settingsSnap.docs[0].data()

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-card w-full py-20 border-b border-border">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight text-foreground">Hakkımızda <span className="text-accent">EndüstriPro</span></h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            2005 yılından bu yana uzman kaynakçılık, boru montajı ve yapısal çelik hizmetleri ile modern endüstrinin temelini atıyoruz.
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-foreground">15 Yılı Aşkın Endüstriyel Mükemmellik</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                {settings?.aboutText || "EndüstriPro tek bir misyonla kuruldu: en katı güvenlik standartlarını korurken en yüksek kalitede endüstriyel müteahhitlik hizmetleri sunmak."}
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Sertifikalı kaynakçılarımız, boru tesisatçılarımız ve çelik işçilerimizden oluşan ekibimiz her projeye onlarca yıllık birleşik deneyim getiriyor. Devasa endüstriyel uygulamalarda hassasiyetin ve güvenilirliğin sadece hedef değil mutlak gereklilikler olduğunu anlıyoruz.
              </p>
              
              <div className="pt-4 grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0" />
                  <span className="font-medium text-foreground">Sertifikalı Uzmanlar</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0" />
                  <span className="font-medium text-foreground">ISO 9001 Uyumlu</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0" />
                  <span className="font-medium text-foreground">Önce Güvenlik Odaklı</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0" />
                  <span className="font-medium text-foreground">Zamanında Teslimat</span>
                </div>
              </div>
            </div>
            
            <div className="relative h-[400px] lg:h-[500px] w-full rounded-2xl overflow-hidden border border-border">
              <div className="absolute inset-0 bg-accent/20 z-10 mix-blend-overlay"></div>
              {/* In a real project, replace with actual imported image using next/image */}
              <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80")' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-accent border-y border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <div className="space-y-2">
              <div className="mx-auto bg-black/20 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Trophy className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-4xl font-bold font-mono">15+</h3>
              <p className="text-white/80 font-medium">Yıllık Tecrübe</p>
            </div>
            <div className="space-y-2">
              <div className="mx-auto bg-black/20 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <CheckCircle2 className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-4xl font-bold font-mono">350+</h3>
              <p className="text-white/80 font-medium">Tamamlanmış Proje</p>
            </div>
            <div className="space-y-2">
              <div className="mx-auto bg-black/20 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-4xl font-bold font-mono">120+</h3>
              <p className="text-white/80 font-medium">Uzman Personel</p>
            </div>
            <div className="space-y-2">
              <div className="mx-auto bg-black/20 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <ShieldCheck className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-4xl font-bold font-mono">%100</h3>
              <p className="text-white/80 font-medium">Güvenlik Kaydı</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-card p-10 rounded-2xl border border-border shadow-sm relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
              <h3 className="text-2xl font-bold mb-4 text-foreground relative z-10">Misyonumuz</h3>
              <p className="text-muted-foreground leading-relaxed relative z-10">
                Kalite, güvenlik ve yeniliğe sarsılmaz bir bağlılıkla üstün endüstriyel müteahhitlik hizmetleri sunmak. Müşterilerimiz için yapısal bütünlük ve operasyonel verimlilik sağlayarak, karmaşık projeler için güvenilir bir ortak olmaya çalışıyoruz.
              </p>
            </div>
            
            <div className="bg-card p-10 rounded-2xl border border-border shadow-sm relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
              <h3 className="text-2xl font-bold mb-4 text-foreground relative z-10">Vizyonumuz</h3>
              <p className="text-muted-foreground leading-relaxed relative z-10">
                Endüstriyel boru montajı, kaynak ve çelik konstrüksiyon alanında ülke çapında ilk sıradaki tanınmış lider olmak. Sağlam altyapı yapılarımızın endüstriyel gelişimin yeni neslini desteklediği bir gelecek öngörüyoruz.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
