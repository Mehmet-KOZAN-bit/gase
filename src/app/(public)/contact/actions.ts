'use server'

import { addDoc, collection } from 'firebase/firestore'
import { db } from '@/lib/firebase'

export async function submitContactMessage(data: { name: string, phone?: string, email: string, message: string }) {
  await addDoc(collection(db, "messages"), {
    name: data.name,
    phone: data.phone || null,
    email: data.email,
    details: data.message,
    isRead: false,
    createdAt: new Date().toISOString()
  });
  return { success: true }
}

export async function submitQuoteRequest(data: { name: string, phone: string, service: string, details: string }) {
  await addDoc(collection(db, "messages"), {
    name: data.name,
    phone: data.phone,
    email: "Belirtilmedi",
    service: data.service,
    details: data.details,
    isRead: false,
    createdAt: new Date().toISOString()
  });
  return { success: true }
}
