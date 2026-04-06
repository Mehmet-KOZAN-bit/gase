'use server'

import { collection, addDoc, doc, deleteDoc, updateDoc } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function addService(formData: FormData) {
  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const iconName = formData.get('iconName') as string
  const imageUrl = formData.get('imageUrl') as string || ''

  await addDoc(collection(db, 'services'), {
    title,
    description,
    iconName: iconName || 'Factory',
    imageUrl,
    createdAt: new Date().toISOString()
  })

  revalidatePath('/services')
  revalidatePath('/admin/services')
  revalidatePath('/')
}

export async function updateService(id: string, formData: FormData) {
  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const iconName = formData.get('iconName') as string
  const imageUrl = formData.get('imageUrl') as string

  await updateDoc(doc(db, 'services', id), {
    title,
    description,
    iconName,
    imageUrl,
  })

  revalidatePath('/services')
  revalidatePath('/admin/services')
  revalidatePath('/')
  redirect('/admin/services')
}

export async function deleteService(id: string) {
  await deleteDoc(doc(db, 'services', id))
  revalidatePath('/services')
  revalidatePath('/admin/services')
  revalidatePath('/')
  redirect('/admin/services')
}
