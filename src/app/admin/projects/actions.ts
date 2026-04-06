'use server'

import { doc, updateDoc, deleteDoc, addDoc, collection } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function updateProject(id: string, formData: FormData) {
  const title = formData.get('title') as string
  const category = formData.get('category') as string
  const description = formData.get('description') as string
  const content = formData.get('content') as string || ''
  const imageUrl = formData.get('imageUrl') as string

  await updateDoc(doc(db, 'projects', id), {
    title,
    category,
    description,
    content,
    imageUrl,
  })

  revalidatePath('/projects')
  revalidatePath('/admin/projects')
  revalidatePath('/')
  redirect('/admin/projects')
}

export async function deleteProject(id: string) {
  await deleteDoc(doc(db, 'projects', id))
  revalidatePath('/projects')
  revalidatePath('/admin/projects')
  revalidatePath('/')
  redirect('/admin/projects')
}

export async function addProject(formData: FormData) {
  const title = formData.get('title') as string
  const category = formData.get('category') as string
  const description = formData.get('description') as string
  const content = formData.get('content') as string || ''
  const imageUrl = formData.get('imageUrl') as string || ''

  await addDoc(collection(db, 'projects'), {
    title,
    category,
    description,
    content,
    imageUrl,
    createdAt: new Date().toISOString()
  })

  revalidatePath('/projects')
  revalidatePath('/admin/projects')
  revalidatePath('/')
}
