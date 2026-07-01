import { NextRequest, NextResponse } from "next/server";

export type IRole = 'ADMIN' | 'USER'
export interface IUser {
    id: number
    nama: string
    email: string
    role: IRole
}

export function proxy(request: NextRequest) {
    const cookieObj = request.cookies.get('user')
    const userCookie = cookieObj ? cookieObj.value : undefined

    const pathname = request.nextUrl.pathname
    const toUserPage = pathname.startsWith('/user')
    const toAdminPage = pathname.startsWith('/admin')
    const isNeedSession = toUserPage || toAdminPage

    if (isNeedSession) {
        if (!userCookie) {
            return NextResponse.redirect(new URL('/', request.url))
        }

        const user = JSON.parse(userCookie) as IUser
        const userRole = user.role

        if (toAdminPage && userRole !== 'ADMIN') {
            return NextResponse.redirect(new URL('/', request.url))
        }
        if (toUserPage && userRole !== 'USER') {
            return NextResponse.redirect(new URL('/', request.url))
        }
    }

    return NextResponse.next()
}
