import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { decrypt } from '@/lib/auth'

export async function proxy(request: NextRequest) {
  const token = request.cookies.get('adminSession')?.value

  const isAuthPage = request.nextUrl.pathname.startsWith('/admin/login')
  const isAdminPage = request.nextUrl.pathname.startsWith('/admin')

  // Not an admin page, pass through
  if (!isAdminPage) return NextResponse.next()

  if (isAuthPage) {
    if (token) {
      // Trying to access login page but already logged in
      const parsed = await decrypt(token)
      if (parsed) return NextResponse.redirect(new URL('/admin', request.url))
    }
    return NextResponse.next()
  }

  // Admin route protection
  if (!token) {
    return NextResponse.redirect(new URL('/admin/login', request.url))
  }

  const parsed = await decrypt(token)
  if (!parsed) {
    return NextResponse.redirect(new URL('/admin/login', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}
