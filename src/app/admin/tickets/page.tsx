'use client'

import { api } from "@/lib/axios"
import { useEffect, useState } from "react"

interface ITicket {
    id: number
    jumlahTiket: number
    tanggalPesan: string
    user: { id: number; nama: string; email: string }
    movie: { judul: string }
    schedule: { tanggal: string; jam: string }
    seats: string
}

export default function AdminTicketsPage() {
    const [tickets, setTickets] = useState<ITicket[]>([])

    useEffect(() => {
        const fetch = async () => {
            try {
                const res = await api.get('/tickets/all')
                setTickets(res.data)
            } catch (e) { console.log(e) }
        }
        fetch()
    }, [])

    return (
        <div>
            <h4 className="fw-bold mb-4">Tiket Terjual</h4>
            <div className="card border-0 shadow-sm">
                <div className="card-body p-0">
                    <table className="table table-hover mb-0">
                        <thead className="table-dark">
                            <tr>
                                <th className="px-4 py-3">No</th>
                                <th className="py-3">Nama Pembeli</th>
                                <th className="py-3">Film</th>
                                <th className="py-3">Jadwal</th>
                                <th className="py-3">Kursi</th>
                                <th className="py-3">Jumlah Tiket</th>
                                <th className="py-3">Tgl Pesan</th>
                            </tr>
                        </thead>
                        <tbody>
                            {tickets.map((t, i) => (
                                <tr key={t.id}>
                                    <td className="px-4 py-3">{i + 1}</td>
                                    <td className="py-3 fw-medium">{t.user.nama}</td>
                                    <td className="py-3">{t.movie.judul}</td>
                                    <td className="py-3">{new Date(t.schedule.tanggal).toLocaleDateString('id-ID')} · {t.schedule.jam}</td>
                                    <td className="py-3">{t.seats || '-'}</td>
                                    <td className="py-3">{t.jumlahTiket} lembar</td>
                                    <td className="py-3 text-muted small">{new Date(t.tanggalPesan).toLocaleString('id-ID')}</td>
                                </tr>
                            ))}
                            {tickets.length === 0 && (
                                <tr><td colSpan={7} className="text-center py-4 text-muted">Belum ada tiket terjual.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
