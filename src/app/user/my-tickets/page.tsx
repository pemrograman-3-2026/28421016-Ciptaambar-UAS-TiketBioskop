'use client'

import { api } from "@/lib/axios"
import { useEffect, useState } from "react"
import { showToast } from "@/components/toast/toast"
import axios from "axios"
import { Ticket, Calendar, Clock, Film } from "lucide-react"

interface ITicket {
    id: number
    jumlahTiket: number
    tanggalPesan: string
    movie: { judul: string; genre: string; image: string | null }
    schedule: { tanggal: string; jam: string }
    seats: string
}

function getCookie(name: string) {
    if (typeof document === 'undefined') return null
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

export default function MyTicketsPage() {
    const [tickets, setTickets] = useState<ITicket[]>([])
    const [isLoading, setIsLoading] = useState(true)

    const fetchTickets = async () => {
        const user = getCookie('user')
        if (!user || !user.id) { 
            setIsLoading(false); 
            return; 
        }

        try {
            const res = await api.get(`/tickets/my-ticket/${user.id}`)
            setTickets(res.data)
        } catch (e) { console.log(e) }
        finally { setIsLoading(false) }
    }

    useEffect(() => { fetchTickets() }, [])

    const handleBatalkan = async (id: number) => {
        if (!confirm('Batalkan tiket ini?')) return
        try {
            const res = await api.delete<{ message: string }>(`/tickets/ticket/${id}`)
            showToast(res.data.message, 'success')
            fetchTickets()
        } catch (error: any) {
            showToast(error.response.data.message || 'Gagal membatalkan', 'danger')
        }
    }

    return (
        <div className="p-3 p-md-4" style={{ minHeight: '100vh' }}>
            <h4 className="fw-bold mb-4 d-flex align-items-center gap-2" style={{ color: '#000' }}>
                <Ticket size={22} style={{ color: '#000' }} /> Tiket Saya
            </h4>

            {isLoading ? (
                <div className="text-center py-5" style={{ color: 'rgba(255,255,255,0.4)' }}>Memuat tiket...</div>
            ) : tickets.length === 0 ? (
                <div className="text-center py-5" style={{ color: 'rgba(255,255,255,0.4)' }}>
                    <Film size={48} style={{ marginBottom: 12, opacity: 0.4 }} />
                    <p>Belum ada tiket yang dibeli.</p>
                </div>
            ) : (
                <div className="row g-3">
                    {tickets.map(ticket => {
                        const tanggal = new Date(ticket.schedule.tanggal)
                        const DAYS = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']
                        const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agt', 'Sep', 'Okt', 'Nov', 'Des']

                        return (
                            <div className="col-12 col-md-6 col-lg-4" key={ticket.id}>
                                <div style={{
                                    background: '#13131a',
                                    borderRadius: 16,
                                    border: '1px solid rgba(255,255,255,0.07)',
                                    overflow: 'hidden'
                                }}>

                                    <div style={{ height: 4, background: 'linear-gradient(90deg, #0033ff, #0022bb)' }} />

                                    <div className="p-3">

                                        <div className="d-flex justify-content-between align-items-start mb-3">
                                            <div>
                                                <h6 className="mb-0 fw-bold" style={{ color: 'white' }}>{ticket.movie.judul}</h6>
                                                <span style={{
                                                    background: 'rgba(0,51,255,0.15)',
                                                    color: '#6688ff',
                                                    fontSize: '0.7rem',
                                                    padding: '2px 8px',
                                                    borderRadius: 20,
                                                    marginTop: 4,
                                                    display: 'inline-block'
                                                }}>
                                                    {ticket.movie.genre}
                                                </span>
                                            </div>
                                            <div style={{
                                                background: '#0033ff',
                                                color: 'white',
                                                borderRadius: 10,
                                                padding: '4px 12px',
                                                fontSize: '0.8rem',
                                                fontWeight: 700,
                                                textAlign: 'center',
                                                minWidth: 40
                                            }}>
                                                <div style={{ fontSize: '1.1rem', lineHeight: 1 }}>{ticket.jumlahTiket}</div>
                                                <div style={{ fontSize: '0.6rem', opacity: 0.8 }}>tiket</div>
                                            </div>
                                        </div>


                                        <div style={{
                                            borderTop: '1px dashed rgba(255,255,255,0.1)',
                                            margin: '0.75rem 0',
                                            position: 'relative'
                                        }} />


                                        <div className="d-flex flex-column gap-2 mb-2">
                                            <div className="d-flex gap-3">
                                                <div className="d-flex align-items-center gap-2" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem' }}>
                                                    <Calendar size={13} style={{ color: '#0033ff' }} />
                                                    <span>{DAYS[tanggal.getDay()]}, {tanggal.getDate()} {MONTHS[tanggal.getMonth()]}</span>
                                                </div>
                                                <div className="d-flex align-items-center gap-2" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem' }}>
                                                    <Clock size={13} style={{ color: '#0033ff' }} />
                                                    <span>{ticket.schedule.jam}</span>
                                                </div>
                                            </div>
                                            {ticket.seats && (
                                                <div className="d-flex align-items-center gap-2" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem' }}>
                                                    <Ticket size={13} style={{ color: '#0033ff' }} />
                                                    <span>Kursi: <strong style={{ color: 'white' }}>{ticket.seats}</strong></span>
                                                </div>
                                            )}
                                        </div>

                                        <div className="d-flex justify-content-between align-items-center mt-2">
                                            <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.7rem' }}>
                                                Dipesan: {new Date(ticket.tanggalPesan).toLocaleDateString('id-ID')}
                                            </span>
                                            <button
                                                className="btn btn-sm"
                                                style={{
                                                    background: 'rgba(0,51,255,0.1)',
                                                    color: '#6688ff',
                                                    border: '1px solid rgba(0,51,255,0.3)',
                                                    borderRadius: 8,
                                                    fontSize: '0.75rem'
                                                }}
                                                onClick={() => handleBatalkan(ticket.id)}
                                            >
                                                Batalkan
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            )}
        </div>
    )
}
