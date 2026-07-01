'use client'

import { api } from "@/lib/axios"
import { useState } from "react"
import { showToast } from "@/components/toast/toast"
import { useRouter } from "next/navigation"
import axios from "axios"
import Link from "next/link"

export default function CreateMovie() {
    const router = useRouter()

    const [judul, setJudul] = useState('')
    const [genre, setGenre] = useState('')
    const [durasi, setDurasi] = useState('')
    const [rating, setRating] = useState('')
    const [ageRating, setAgeRating] = useState('SU')
    const [director, setDirector] = useState('')
    const [synopsis, setSynopsis] = useState('')
    const [lokasi, setLokasi] = useState('')
    const [harga, setHarga] = useState('')
    const [image, setImage] = useState<File | null>(null)

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setImage(e.target.files[0])
        } else {
            setImage(null)
        }
    }

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        try {
            const formData = new FormData()
            formData.append('judul', judul)
            formData.append('genre', genre)
            formData.append('durasi', durasi)
            formData.append('rating', rating)
            formData.append('ageRating', ageRating)
            formData.append('director', director)
            formData.append('synopsis', synopsis)
            formData.append('lokasi', lokasi)
            formData.append('harga', harga)
            if (image) formData.append('image', image)

            const res = await api.post('/movies/create', formData, { withCredentials: true })
            showToast(res.data.message, 'success')
            router.push('/admin/movie')
        } catch (error: any) {
            showToast(error.response.data.message || 'Gagal menambah film', 'danger')
        }
    }

    return (
        <div className="card border-0 shadow-sm">
            <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
                <h5 className="mb-0 fw-bold">Tambah Film</h5>
                <Link href="/admin/movie" className="btn btn-sm btn-light">← Kembali</Link>
            </div>
            <div className="card-body">
                <form onSubmit={onSubmit}>
                    <div className="row">
                        <div className="col-md-8">
                            <div className="mb-3">
                                <label className="form-label small fw-semibold">Judul Film</label>
                                <input type="text" className="form-control" onChange={e => setJudul(e.target.value)} required />
                            </div>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label small fw-semibold">Genre</label>
                                    <input type="text" className="form-control" placeholder="Action, Drama, dll" onChange={e => setGenre(e.target.value)} required />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label small fw-semibold">Durasi (Menit)</label>
                                    <input type="number" className="form-control" onChange={e => setDurasi(e.target.value)} required />
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-md-4 mb-3">
                                    <label className="form-label small fw-semibold">Rating (0-10)</label>
                                    <input type="number" step="0.1" min="0" max="10" className="form-control" onChange={e => setRating(e.target.value)} required />
                                </div>
                                <div className="col-md-4 mb-3">
                                    <label className="form-label small fw-semibold">Age Rating</label>
                                    <select className="form-select" value={ageRating} onChange={e => setAgeRating(e.target.value)}>
                                        <option value="SU">SU (Semua Umur)</option>
                                        <option value="13+">13+</option>
                                        <option value="17+">17+</option>
                                        <option value="21+">21+</option>
                                        <option value="D">D (Dewasa)</option>
                                    </select>
                                </div>
                                <div className="col-md-4 mb-3">
                                    <label className="form-label small fw-semibold">Sutradara</label>
                                    <input type="text" className="form-control" onChange={e => setDirector(e.target.value)} required />
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label small fw-semibold">Lokasi Bioskop</label>
                                    <input type="text" className="form-control" placeholder="Nama bioskop / kota" onChange={e => setLokasi(e.target.value)} required />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label small fw-semibold">Harga Tiket (Rp)</label>
                                    <input type="number" className="form-control" placeholder="50000" onChange={e => setHarga(e.target.value)} required />
                                </div>
                            </div>
                            <div className="mb-3">
                                <label className="form-label small fw-semibold">Sinopsis</label>
                                <textarea className="form-control" rows={4} onChange={e => setSynopsis(e.target.value)} required />
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="mb-3">
                                <label className="form-label small fw-semibold">Poster Film</label>
                                <input type="file" className="form-control" accept="image/*" onChange={handleFileChange} />
                                {image && (
                                    <div className="mt-2">
                                        <img
                                            src={URL.createObjectURL(image)}
                                            alt="preview"
                                            style={{ width: '100%', maxHeight: 280, objectFit: 'cover', borderRadius: 10 }}
                                        />
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="d-flex justify-content-end gap-2 mt-2">
                        <Link href="/admin/movie" className="btn btn-light px-4">Batal</Link>
                        <button type="submit" className="btn btn-primary px-4">Simpan Film</button>
                    </div>
                </form>
            </div>
        </div>
    )
}