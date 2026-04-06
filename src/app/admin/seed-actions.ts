'use server'

import { collection, doc, setDoc, addDoc, getDocs } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { revalidatePath } from 'next/cache'

export async function seedDatabase() {
  // 1. Settings
  await setDoc(doc(db, 'settings', 'main'), {
    siteName: 'GASE',
    heroTitle: 'Endüstriyel Boru Montajı &amp; <span class="text-accent">Kaynak Çözümleri</span>',
    heroSubtitle: 'Büyük ölçekli projeler için güvenilir, sertifikalı ve deneyimli ekip.',
    aboutText: 'GASE tek bir misyonla kuruldu: en katı güvenlik standartlarını korurken en yüksek kalitede endüstriyel müteahhitlik hizmetleri sunmak.',
    phone: '+90 (555) 123 4567',
    email: 'info@gase.com.tr',
    address: 'İstanbul, Türkiye',
    whatsappNumber: '905551234567',
  }, { merge: true })

  // 2. Services — sadece yoksa ekle
  const servicesSnap = await getDocs(collection(db, 'services'))
  if (servicesSnap.empty) {
    const services = [
      { title: 'Boru Montajı', description: 'Endüstriyel tesisler, rafineriler ve üretim fabrikaları için karmaşık boru sistemlerinin uzman kurulumu. Yüksek basınçlı, yüksek sıcaklıklı ve aşındırıcı kimyasal hatları işliyoruz.', iconName: 'Factory' },
      { title: 'Profesyonel Kaynak', description: 'En yüksek ASME ve AWS standartlarını karşılayan sertifikalı endüstriyel kaynak hizmetleri. TIG, MIG ve Elektrot kaynağı ile uğraşmaktadır.', iconName: 'Flame' },
      { title: 'Çelik Konstrüksiyon', description: 'Endüstriyel binalar, ekipman destekleri, platformlar ve karmaşık yapısal ağlar için tam hizmet yapısal çelik imalatı ve montajı.', iconName: 'Building2' },
      { title: 'Bakım ve Onarım', description: 'Minimum duruş süresiyle tesisinizin en yüksek verimlilikte çalışmasını sağlamak için kapsamlı bakım, acil onarım ve geri dönüşüm hizmetleri.', iconName: 'Wrench' },
    ]
    for (const s of services) {
      await addDoc(collection(db, 'services'), { ...s, createdAt: new Date().toISOString() })
    }
  }

  // 3. Projects — sadece yoksa ekle
  const projectsSnap = await getDocs(collection(db, 'projects'))
  if (projectsSnap.empty) {
    const projects = [
      { title: 'Petrol Rafinerisi Genişletmesi', category: 'Boru Montajı', description: 'Büyük bir bölgesel petrol rafinerisi için 5 milden fazla yüksek basınçlı boru tesisatını içeren eksiksiz boru hattı altyapısının genişletilmesi.', imageUrl: 'https://images.unsplash.com/photo-1587393855524-087f83d95bc9?auto=format&fit=crop&q=80' },
      { title: 'Otomotiv Fabrikası Çatısı', category: 'Çelik Konstrüksiyon', description: '500.000 metrekarelik bir otomotiv üretim tesisi için çekirdek çelik iskeletin sıfır güvenlik olayı ile rekor sürede inşa edilmesi.', imageUrl: 'https://images.unsplash.com/photo-1541888086225-b986b71f92ad?auto=format&fit=crop&q=80' },
      { title: 'Kimyasal Tesis Boru Hattı Onarımı', category: 'Kaynak Hizmetleri', description: 'Kritik bir kimyasal işleme ünitesi için operasyonel duruş süresini en aza indiren acil yüksek basınçlı özel kaynak onarımları.', imageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356fce?auto=format&fit=crop&q=80' },
      { title: 'Hidroelektrik Baraj Bakımı', category: 'Bakım ve Onarım', description: 'Büyük bir belediye hidroelektrik tesisindeki türbin muhafazası bileşenlerinin rutin yapısal bakımı ve güçlendirilmesi.', imageUrl: 'https://images.unsplash.com/photo-1481026469463-66327c86e544?auto=format&fit=crop&q=80' },
      { title: 'Doğalgaz Dağıtım Ağı', category: 'Boru Montajı', description: 'Gelişmiş kazısız teknoloji ve sertifikalı kaynak kullanılarak doğalgaz dağıtım borularının şehir çapında yükseltilmesi.', imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80' },
      { title: 'Depo Dağıtım Merkezi', category: 'Çelik Konstrüksiyon', description: 'Büyük bir e-ticaret dağıtım merkezi için tasarım odaklı çelik imalatı ve montajı.', imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80' },
    ]
    for (const p of projects) {
      await addDoc(collection(db, 'projects'), { ...p, createdAt: new Date().toISOString() })
    }
  }

  revalidatePath('/')
  revalidatePath('/projects')
  revalidatePath('/services')
  revalidatePath('/about')
  revalidatePath('/contact')
  revalidatePath('/admin')
}
