'use client'

import { Suspense, useState, useEffect } from "react"
import { api } from "@/lib/axios"
import { useParams, useSearchParams, useRouter } from "next/navigation"
import { showToast } from "@/components/toast/toast"
import { Calendar, Clock, ArrowLeft, CheckCircle } from "lucide-react"

const SEAT_ROWS = ['A', 'B', 'C', 'D']
const SEAT_COLS = [1, 2, 3, 4, 5]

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

function BookingContent() {
    const router = useRouter()
    const { movieId } = useParams()
    const searchParams = useSearchParams()

    const scheduleId = searchParams.get('scheduleId')
    const movieTitle = searchParams.get('movieTitle')
    const jam = searchParams.get('jam')
    const tanggal = searchParams.get('tanggal')

    const [selectedSeats, setSelectedSeats] = useState<string[]>([])
    const [takenSeats, setTakenSeats] = useState<string[]>([])
    const [isLoading, setIsLoading] = useState(false)

    useEffect(() => {
        const fetchBookedSeats = async () => {
            if (!scheduleId) return
            try {
                const res = await api.get(`/tickets/booked-seats/${scheduleId}`)
                setTakenSeats(res.data.bookedSeats)
            } catch (error) {
                console.log("Failed to fetch booked seats", error)
            }
        }
        fetchBookedSeats()
    }, [scheduleId])

    const toggleSeat = (seat: string) => {
        if (takenSeats.includes(seat)) return;
        
        let newSeats = [];
        if (selectedSeats.includes(seat)) {
            for (let i = 0; i < selectedSeats.length; i++) {
                if (selectedSeats[i] !== seat) {
                    newSeats.push(selectedSeats[i]);
                }
            }
        } else {
            for (let i = 0; i < selectedSeats.length; i++) {
                newSeats.push(selectedSeats[i]);
            }
            newSeats.push(seat);
        }
        
        setSelectedSeats(newSeats);
    }

    const handleConfirm = async () => {
        if (selectedSeats.length === 0) return
        setIsLoading(true)

        const user = getCookie('user')
        if (!user || !user.id) {
            showToast('Sesi tidak ditemukan, silakan login ulang.', 'danger')
            router.push('/')
            return
        }

        try {
            let finalScheduleId = 0;
            if (scheduleId) {
                finalScheduleId = parseInt(scheduleId);
            }

            const res = await api.post('/tickets/ticket', {
                userId: user.id,
                movieId: parseInt(movieId as string),
                scheduleId: finalScheduleId,
                jumlahTiket: selectedSeats.length,
                seats: selectedSeats.join(', ')
            }, { withCredentials: true })

            showToast(res.data.message, 'success')
            router.push('/user/my-tickets')
        } catch (error: any) {
            showToast(error.response.data.message || 'Pembelian gagal', 'danger')
        } finally {
            setIsLoading(false)
        }
    }

    const formattedDate = tanggal ? new Date(tanggal).toLocaleDateString('id-ID', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    }) : ''

    return (
        <div className="container py-4" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <button className="btn btn-outline-secondary mb-3 d-flex align-items-center gap-2" onClick={() => router.back()}>
                <ArrowLeft size={16} /> Kembali
            </button>
            
            <h4 className="fw-bold mb-1">Pilih Kursi</h4>
            <p className="text-muted mb-4">{movieTitle}</p>

            <div className="card mb-4 shadow-sm border-0 bg-white">
                <div className="card-body">
                    <h6 className="card-title fw-bold">Detail Pertunjukan</h6>
                    <div className="d-flex gap-4">
                        <div className="d-flex align-items-center">
                            <Calendar size={16} className="text-primary me-2" />
                            <span>{formattedDate}</span>
                        </div>
                        <div className="d-flex align-items-center">
                            <Clock size={16} className="text-primary me-2" />
                            <span>{jam}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="card mb-4 shadow-sm border-0 bg-white">
                <div className="card-body">
                    <h6 className="card-title fw-bold text-center mb-4">Layar Bioskop</h6>
                    <hr className="mb-4" style={{ opacity: 0.1 }} />
                    
                    <div className="d-flex flex-column align-items-center gap-2">
                        {SEAT_ROWS.map(row => (
                            <div key={row} className="d-flex gap-2">
                                {SEAT_COLS.map(col => {
                                    const seat = `${row}${col}`
                                    const isTaken = takenSeats.includes(seat)
                                    const isSelected = selectedSeats.includes(seat)
                                    
                                    let btnClass = "btn btn-outline-primary"
                                    if (isTaken) btnClass = "btn btn-secondary disabled"
                                    else if (isSelected) btnClass = "btn btn-primary"

                                    return (
                                        <button
                                            key={seat}
                                            className={`${btnClass}`}
                                            style={{ width: '50px', height: '40px', padding: 0 }}
                                            onClick={() => toggleSeat(seat)}
                                            disabled={isTaken}
                                        >
                                            {seat}
                                        </button>
                                    )
                                })}
                            </div>
                        ))}
                    </div>

                    <div className="d-flex justify-content-center gap-4 mt-4">
                        <span className="d-flex align-items-center gap-2">
                            <div className="btn btn-outline-primary btn-sm" style={{ width: 24, height: 24, padding: 0 }} />
                            <small>Tersedia</small>
                        </span>
                        <span className="d-flex align-items-center gap-2">
                            <div className="btn btn-primary btn-sm" style={{ width: 24, height: 24, padding: 0 }} />
                            <small>Dipilih</small>
                        </span>
                        <span className="d-flex align-items-center gap-2">
                            <div className="btn btn-secondary btn-sm" style={{ width: 24, height: 24, padding: 0 }} />
                            <small>Terisi</small>
                        </span>
                    </div>
                </div>
            </div>

            {selectedSeats.length > 0 && (
                <div className="card shadow-sm border-0 bg-white mb-4">
                    <div className="card-body">
                        <h6 className="card-title fw-bold">Ringkasan Pesanan</h6>
                        <div className="d-flex justify-content-between mt-3">
                            <span>Kursi: <strong>{selectedSeats.join(', ')}</strong></span>
                            <span>Total Tiket: <strong>{selectedSeats.length}</strong></span>
                        </div>
                    </div>
                </div>
            )}

            <button
                className="btn btn-primary w-100 py-2 d-flex align-items-center justify-content-center gap-2"
                disabled={selectedSeats.length === 0 || isLoading}
                onClick={handleConfirm}
            >
                <CheckCircle size={18} />
                {isLoading ? 'Memproses...' : `Konfirmasi ${selectedSeats.length} Tiket`}
            </button>
        </div>
    )
}

export default function BookTicketPage() {
    return (
        <Suspense fallback={
            <div className="container py-4 text-center">
                <div className="text-muted">Memuat...</div>
            </div>
        }>
            <BookingContent />
        </Suspense>
    )
}
