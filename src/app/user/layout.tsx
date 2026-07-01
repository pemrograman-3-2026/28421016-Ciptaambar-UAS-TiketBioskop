'use client'

import Navbar from "@/components/layouts/Navbar";
import Sidebar from "@/components/layouts/Sidebar";
import { userMenu } from "@/components/layouts/menu/userMenu";
import React, { useState } from "react";

export default function UserLayout({
    children
}: Readonly<{
    children: React.ReactNode
}>) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [collapsed, setCollapsed] = useState(false);
    return (
        <div className="d-flex" style={{ background: '#0a0a0f', minHeight: '100vh' }}>
            <div
                className={`sidebar-backdrop ${sidebarOpen ? "show" : ""}`}
                onClick={() => setSidebarOpen(false)}
            />

            <Sidebar
                isOpen={sidebarOpen}
                collapsed={collapsed}
                menu={userMenu}
                onClose={() => setSidebarOpen(false)}
            />

            <div className="flex-grow-1 d-flex flex-column" style={{ minHeight: '100vh' }}>
                <Navbar
                    onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
                    onToggleCollapse={() => setCollapsed(!collapsed)}
                />
                <main className="flex-grow-1 bg-light">
                    {children}
                </main>
            </div>
        </div>
    )
}