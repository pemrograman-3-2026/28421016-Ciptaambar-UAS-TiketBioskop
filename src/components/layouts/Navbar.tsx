'use client'
import React, { useState, useEffect } from 'react';
import { logoutAction } from "./logout";
import { useRouter } from "next/navigation";

export default function Navbar({
    onToggleSidebar,
    onToggleCollapse
}: {
    onToggleSidebar: () => void,
    onToggleCollapse: () => void,
}) {
    const router = useRouter()
    const [roleLabel, setRoleLabel] = useState('User')
    const [nama, setNama] = useState('')

    useEffect(() => {
        const getCookie = (name: string) => {
            const value = `; ${document.cookie}`
            const parts = value.split(`; ${name}=`)
            if (parts.length === 2) {
                const lastPart = parts.pop()
                if (lastPart) {
                    const firstPart = lastPart.split(';').shift()
                    if (firstPart) {
                        try {
                            return JSON.parse(decodeURIComponent(firstPart))
                        } catch (e) {
                            return null
                        }
                    }
                }
            }
            return null
        }
        const user = getCookie('user')
        if (user) {
            setRoleLabel(user.role === 'ADMIN' ? 'Admin' : 'User')
            setNama(user.nama || '')
        }
    }, [])

    const onLogout = async () => {
        await logoutAction()
        router.push("/")
    }

    return (
        <nav className="navbar navbar-light bg-white border-bottom px-3" style={{ minHeight: 60 }}>
            <div className="d-flex align-items-center gap-2">
                <button
                    className="btn btn-sm btn-outline-secondary d-md-none"
                    onClick={onToggleSidebar}
                >☰</button>
                <button
                    className="btn btn-sm btn-outline-secondary d-none d-md-inline-flex"
                    onClick={onToggleCollapse}
                >☰</button>
                <span className="text-muted small fw-semibold">{roleLabel}</span>
            </div>

            <div className="d-flex align-items-center gap-3">
                {nama && (
                    <span className="small fw-medium text-dark d-none d-sm-inline">
                        Halow, {nama}
                    </span>
                )}
                <button
                    className="btn btn-sm btn-outline-primary"
                    onClick={onLogout}
                >
                    Logout
                </button>
            </div>
        </nav>
    )
}