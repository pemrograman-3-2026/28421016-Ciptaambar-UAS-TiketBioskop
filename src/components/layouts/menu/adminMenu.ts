import { LayoutDashboard, Film, CalendarDays, Ticket } from "lucide-react";

export const adminMenu = [
    { to: "/admin", icon: LayoutDashboard, label: "Dashboard" },
    { to: "/admin/movie", icon: Film, label: "Film" },
    { to: "/admin/schedule", icon: CalendarDays, label: "Jadwal" },
    { to: "/admin/tickets", icon: Ticket, label: "Tiket Terjual" },
];

export type IMenu = typeof adminMenu[0]