'use client'

import { api } from "@/lib/axios"
import Link from "next/link"
import { useEffect, useState } from "react"
import { showToast } from "@/components/toast/toast"
import Image from "next/image"
import baseURL from "@/lib/axios"

export interface IMovie {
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
}

export default function AdminMoviePage() {
    const [movies, setMovies] = useState<IMovie[]>([])

    const getdata = async () => {
        try {
            const res = await api.get('/movies/movies')
            setMovies(res.data as IMovie[])
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => { getdata() }, [])

    const deleteData = async (id: number) => {
        if (!confirm('Hapus film ini?')) return
        try {
            const res = await api.delete(`/movies/delete/${id}`)
            showToast(res.data.message, 'success')
            getdata()
        } catch (error: any) {
            showToast(error.response.data.message || 'Gagal menghapus', 'danger')
        }
    }

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h4 className="fw-bold mb-0">Daftar Film</h4>
                <Link href="/admin/movie/create">
                    <button className="btn btn-primary">+ Tambah Film</button>
                </Link>
            </div>

            <div className="bg-white rounded shadow-sm overflow-hidden">
                <table className="table table-hover mb-0">
                    <thead className="table-dark">
                        <tr>
                            <th className="px-4 py-3">No</th>
                            <th className="py-3">Poster</th>
                            <th className="py-3">Judul</th>
                            <th className="py-3">Genre</th>
                            <th className="py-3">Durasi</th>
                            <th className="py-3">Rating</th>
                            <th className="py-3">Harga</th>
                            <th className="py-3">Lokasi</th>
                            <th className="py-3">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {movies.map((movie, index) => (
                            <tr key={movie.id}>
                                <td className="px-4 py-3">{index + 1}</td>
                                <td className="py-3">
                                    {movie.image ? (
                                        <Image
                                            src={`${baseURL}/image/${movie.image}`}
                                            width={50}
                                            height={70}
                                            alt={movie.judul}
                                            unoptimized
                                            style={{ objectFit: 'cover', borderRadius: '6px' }}
                                        />
                                    ) : (
                                        <div style={{ width: 50, height: 70, background: '#eee', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>🎬</div>
                                    )}
                                </td>
                                <td className="py-3 fw-semibold">{movie.judul}</td>
                                <td className="py-3"><span className="badge bg-primary">{movie.genre}</span></td>
                                <td className="py-3">{movie.durasi} menit</td>
                                <td className="py-3">⭐ {movie.rating}</td>
                                <td className="py-3">Rp {movie.harga?.toLocaleString('id-ID')}</td>
                                <td className="py-3 small text-muted">{movie.lokasi}</td>
                                <td className="py-3">
                                    <div className="d-flex gap-2">
                                        <Link href={`/admin/movie/edit/${movie.id}`}>
                                            <button className="btn btn-sm btn-warning">Edit</button>
                                        </Link>
                                        <button onClick={() => deleteData(movie.id)} className="btn btn-sm btn-outline-primary">Hapus</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {movies.length === 0 && (
                            <tr>
                                <td colSpan={8} className="text-center py-4 text-muted">Belum ada film.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}