'use server'

import { encrypt, decrypt } from '@/lib/auth'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '@/lib/firebase'

export async function login(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password)
    const user = userCredential.user

    const expires = new Date(Date.now() + 24 * 60 * 60 * 1000)
    const session = await encrypt({ role: 'admin', uid: user.uid, expires })

    const cookieStore = await cookies()
    cookieStore.set('adminSession', session, { expires, httpOnly: true, secure: process.env.NODE_ENV === 'production' })
    
  } catch (error: any) {
    return { error: 'Giriş başarısız. Lütfen bilgilerinizi kontrol edin.' }
  }

  redirect('/admin')
}

export async function logout() {
  const cookieStore = await cookies()
  cookieStore.set('adminSession', '', { expires: new Date(0) })
  redirect('/admin/login')
}
