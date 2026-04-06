'use server'

import { doc, setDoc } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { revalidatePath } from 'next/cache'

export async function updateSettings(formData: FormData) {
  const siteName = formData.get('siteName') as string
  const heroTitle = formData.get('heroTitle') as string
  const heroSubtitle = formData.get('heroSubtitle') as string
  const aboutText = formData.get('aboutText') as string
  const phone = formData.get('phone') as string
  const email = formData.get('email') as string
  const address = formData.get('address') as string
  const whatsappNumber = formData.get('whatsappNumber') as string

  await setDoc(doc(db, 'settings', 'main'), {
    siteName, heroTitle, heroSubtitle, aboutText, phone, email, address, whatsappNumber
  }, { merge: true })

  revalidatePath('/')
  revalidatePath('/about')
  revalidatePath('/contact')
  revalidatePath('/admin/settings')
  
  return { success: true }
}
