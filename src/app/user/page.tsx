'use client'

import { api } from "@/lib/axios"
import baseURL from "@/lib/axios"
import { useEffect, useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Ticket } from "lucide-react"

interface ISchedule {
    id: number
    movieId: number
    tanggal: string
    jam: string
}

interface IMovie {
    id: number
    judul: string
    genre: string
    durasi: number
    image: string | null
    rating: number
    ageRating: string
    director: string
    synopsis: string
    lokasi: string
    harga: number
    schedules: ISchedule[]
}

function MovieRow({ movie, index, router }: { movie: IMovie, index: number, router: any }) {
    const [selectedSchedule, setSelectedSchedule] = useState<ISchedule | null>(null)
    
    const handleBuyTicket = () => {
        if (!selectedSchedule) return
        router.push(
            `/user/book/${movie.id}?scheduleId=${selectedSchedule.id}&movieTitle=${encodeURIComponent(movie.judul)}&jam=${selectedSchedule.jam}&tanggal=${selectedSchedule.tanggal}`
        )
    }

    return (
        <tr>
            <td className="px-4 py-3 align-middle">{index + 1}</td>
            <td className="py-3 align-middle">
                {movie.image ? (
                    <Image
                        src={`${baseURL}/image/${movie.image}`}
                        width={50}
                        height={70}
                        alt={movie.judul}
                        unoptimized
                        style={{ objectFit: 'cover', borderRadius: '4px' }}
                    />
                ) : (
                    <div style={{ width: 50, height: 70, background: '#eee', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🎬</div>
                )}
            </td>
            <td className="py-3 align-middle fw-bold">{movie.judul}</td>
            <td className="py-3 align-middle">{movie.genre}</td>
            <td className="py-3 align-middle">Rp {movie.harga ? movie.harga.toLocaleString('id-ID') : 0}</td>
            <td className="py-3 align-middle">
                <select 
                    className="form-select form-select-sm" 
                    style={{ width: '150px' }}
                    onChange={(e) => {
                        const sched = movie.schedules.find(s => s.id === parseInt(e.target.value))
                        setSelectedSchedule(sched || null)
                    }}
                    value={selectedSchedule?.id || ""}
                >
                    <option value="" disabled>-- Pilih Jadwal --</option>
                    {movie.schedules && movie.schedules.map(s => {
                        const d = new Date(s.tanggal)
                        return (
                            <option key={s.id} value={s.id}>
                                {d.toLocaleDateString('id-ID')} - {s.jam}
                            </option>
                        )
                    })}
                </select>
            </td>
            <td className="py-3 align-middle">
                <button 
                    className="btn btn-sm btn-primary d-flex align-items-center gap-2" 
                    disabled={!selectedSchedule}
                    onClick={handleBuyTicket}
                >
                    <Ticket size={14} />
                    Beli Tiket
                </button>
            </td>
        </tr>
    )
}

export default function UserCinemaPage() {
    const router = useRouter()
    const [movies, setMovies] = useState<IMovie[]>([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                const res = await api.get('/movies/movies')
                setMovies(res.data)
            } catch (e) { console.log(e) }
            finally { setIsLoading(false) }
        }
        fetchMovies()
    }, [])

    return (
        <div className="p-3 p-md-4">
            <h4 className="fw-bold mb-4">Daftar Film</h4>
            
            <div className="bg-white rounded shadow-sm overflow-hidden">
                <table className="table table-hover mb-0">
                    <thead className="table-dark">
                        <tr>
                            <th className="px-4 py-3">No</th>
                            <th className="py-3">Poster</th>
                            <th className="py-3">Judul Film</th>
                            <th className="py-3">Genre</th>
                            <th className="py-3">Harga</th>
                            <th className="py-3">Pilih Jadwal</th>
                            <th className="py-3">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {movies.map((movie, index) => (
                            <MovieRow key={movie.id} movie={movie} index={index} router={router} />
                        ))}
                        {movies.length === 0 && !isLoading && (
                            <tr>
                                <td colSpan={7} className="text-center py-4 text-muted">Belum ada film yang ditambahkan.</td>
                            </tr>
                        )}
                        {isLoading && (
                            <tr>
                                <td colSpan={7} className="text-center py-4 text-muted">Memuat katalog film...</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}