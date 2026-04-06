import { Metadata } from "next"
import { MapPin, Phone, Mail, Clock } from "lucide-react"
import { QuoteForm } from "@/components/forms/QuoteForm"
import { collection, getDocs } from "firebase/firestore"
import { db } from "@/lib/firebase"

export const metadata: Metadata = {
  title: "İletişim | EndüstriPro",
  description: "Endüstriyel boru montajı, kaynak ve konstrüksiyon ihtiyaçlarınız için EndüstriPro ile iletişime geçin.",
}

export const dynamic = 'force-dynamic'

export default async function ContactPage() {
  const settingsSnap = await getDocs(collection(db, 'settings'))
  const settings = settingsSnap.empty ? null : settingsSnap.docs[0].data()

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-card w-full py-20 border-b border-border">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight text-foreground">Bize Ücretsiz <span className="text-accent">Ulaşın</span></h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Bir sonraki endüstriyel projenize başlamaya hazır mısınız? Danışmanlık veya fiyat teklifi için uzman ekibimize ulaşın.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Contact Information */}
            <div className="space-y-8 lg:col-span-1">
              <div>
                <h2 className="text-2xl font-bold mb-6 text-foreground">İletişim Bilgileri</h2>
                <p className="text-muted-foreground mb-8">
                  Hizmetlerimiz, fiyatlandırmamız veya müsaitlik durumumuz hakkında bir sorunuz varsa ekibimiz tüm sorularınızı yanıtlamaya hazırdır.
                </p>
                
                <div className="space-y-6">
                  {settings?.address && (
                    <div className="flex items-start gap-4">
                      <div className="bg-accent/10 p-3 rounded-lg border border-accent/20">
                        <MapPin className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">Merkez Ofis</h4>
                        <p className="text-muted-foreground">{settings.address}</p>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex items-start gap-4">
                    <div className="bg-accent/10 p-3 rounded-lg border border-accent/20">
                      <Phone className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Telefon</h4>
                      <p className="text-muted-foreground">{settings?.phone || '+90 (555) 123 4567'}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="bg-accent/10 p-3 rounded-lg border border-accent/20">
                      <Mail className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">E-posta</h4>
                      <p className="text-muted-foreground">{settings?.email || 'info@endustripro.com'}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="bg-accent/10 p-3 rounded-lg border border-accent/20">
                      <Clock className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Çalışma Saatleri</h4>
                      <p className="text-muted-foreground">Pzt - Cum: 08:00 - 18:00<br/>Cumartesi: 09:00 - 14:00</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Forms Section */}
            <div className="lg:col-span-2 space-y-12">
              <QuoteForm />
            </div>
            
          </div>
        </div>
      </section>
    </div>
  )
}
