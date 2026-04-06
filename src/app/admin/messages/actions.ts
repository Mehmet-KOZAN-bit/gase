'use server'

import { doc, updateDoc, deleteDoc } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { revalidatePath } from 'next/cache'

export async function markAsRead(id: string) {
  await updateDoc(doc(db, 'messages', id), { isRead: true })
  revalidatePath('/admin/messages')
  revalidatePath('/admin')
}

export async function deleteMessage(id: string) {
  await deleteDoc(doc(db, 'messages', id))
  revalidatePath('/admin/messages')
  revalidatePath('/admin')
}
