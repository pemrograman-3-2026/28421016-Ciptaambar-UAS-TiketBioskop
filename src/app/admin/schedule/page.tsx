'use client'

import { api } from "@/lib/axios"
import { useState, useEffect } from "react"
import { showToast } from "@/components/toast/toast"
import axios from "axios"
import { IMovie } from "../movie/page"

interface ISchedule {
    id: number
    movieId: number
    tanggal: string
    jam: string
    movie: IMovie
}

export default function AdminSchedulePage() {
    const [schedules, setSchedules] = useState<ISchedule[]>([])
    const [movies, setMovies] = useState<IMovie[]>([])
    const [movieId, setMovieId] = useState('')
    const [tanggal, setTanggal] = useState('')
    const [jam, setJam] = useState('')

    const fetchAll = async () => {
        try {
            const sRes = await api.get('/schedules/all')
            const mRes = await api.get('/movies/movies')
            setSchedules(sRes.data)
            setMovies(mRes.data)
        } catch (e) {
            console.log(e)
        }
    }

    useEffect(() => { fetchAll() }, [])

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        try {
            const res = await api.post('/schedules/create', { movieId: parseInt(movieId), tanggal, jam }, { withCredentials: true })
            showToast(res.data.message, 'success')
            setMovieId(''); setTanggal(''); setJam('')
            fetchAll()
        } catch (error: any) {
            showToast(error.response.data.message || 'Gagal', 'danger')
        }
    }

    const handleDelete = async (id: number) => {
        if (!confirm('Hapus jadwal ini?')) return
        try {
            const res = await api.delete<{ message: string }>(`/schedules/${id}`)
            showToast(res.data.message, 'success')
            fetchAll()
        } catch (error: any) {
            showToast(error.response.data.message || 'Gagal', 'danger')
        }
    }

    return (
        <div>
            <h4 className="fw-bold mb-4">Jadwal Tayang</h4>
            <div className="row g-4">
                <div className="col-md-4">
                    <div className="card border-0 shadow-sm">
                        <div className="card-header bg-white py-3">
                            <h6 className="mb-0 fw-bold">Tambah Jadwal</h6>
                        </div>
                        <div className="card-body">
                            <form onSubmit={onSubmit}>
                                <div className="mb-3">
                                    <label className="form-label small fw-semibold">Film</label>
                                    <select className="form-select" value={movieId} onChange={e => setMovieId(e.target.value)} required>
                                        <option value="">-- Pilih Film --</option>
                                        {movies.map(m => (
                                            <option key={m.id} value={m.id}>{m.judul}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label small fw-semibold">Tanggal Tayang</label>
                                    <input type="date" className="form-control" value={tanggal} onChange={e => setTanggal(e.target.value)} required />
                                </div>
                                <div className="mb-4">
                                    <label className="form-label small fw-semibold">Jam Tayang</label>
                                    <input type="time" className="form-control" value={jam} onChange={e => setJam(e.target.value)} required />
                                </div>
                                <button type="submit" className="btn btn-primary w-100">Tambah Jadwal</button>
                            </form>
                        </div>
                    </div>
                </div>

                <div className="col-md-8">
                    <div className="card border-0 shadow-sm">
                        <div className="card-header bg-white py-3">
                            <h6 className="mb-0 fw-bold">Daftar Jadwal Tayang</h6>
                        </div>
                        <div className="card-body p-0">
                            <table className="table table-hover mb-0">
                                <thead className="table-light">
                                    <tr>
                                        <th className="px-4 py-3">Film</th>
                                        <th className="py-3">Tanggal</th>
                                        <th className="py-3">Jam</th>
                                        <th className="py-3">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {schedules.map(s => (
                                        <tr key={s.id}>
                                            <td className="px-4 py-3 fw-medium">{s.movie?.judul}</td>
                                            <td className="py-3">{new Date(s.tanggal).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</td>
                                            <td className="py-3">{s.jam}</td>
                                            <td className="py-3">
                                                <button onClick={() => handleDelete(s.id)} className="btn btn-sm btn-outline-primary">Hapus</button>
                                            </td>
                                        </tr>
                                    ))}
                                    {schedules.length === 0 && (
                                        <tr><td colSpan={4} className="text-center py-4 text-muted">Belum ada jadwal.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
