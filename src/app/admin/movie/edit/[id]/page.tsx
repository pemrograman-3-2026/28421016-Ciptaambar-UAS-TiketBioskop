'use client'

import { api } from "@/lib/axios"
import baseURL from "@/lib/axios"
import { useState, useEffect } from "react"
import { showToast } from "@/components/toast/toast"
import { useRouter, useParams } from "next/navigation"
import axios from "axios"
import Link from "next/link"
import Image from "next/image"
import { IMovie } from "../../page"

export default function EditMovie() {
    const router = useRouter()
    const { id } = useParams()

    const [judul, setJudul] = useState('')
    const [genre, setGenre] = useState('')
    const [durasi, setDurasi] = useState('')
    const [rating, setRating] = useState('')
    const [ageRating, setAgeRating] = useState('SU')
    const [director, setDirector] = useState('')
    const [synopsis, setSynopsis] = useState('')
    const [lokasi, setLokasi] = useState('')
    const [harga, setHarga] = useState('')
    const [existingImage, setExistingImage] = useState<string | null>(null)
    const [image, setImage] = useState<File | null>(null)

    useEffect(() => {
        const fetchMovie = async () => {
            try {
                const res = await api.get(`/movies/${id}`)
                const data: IMovie = res.data
                setJudul(data.judul)
                setGenre(data.genre)
                setDurasi(data.durasi.toString())
                setRating(data.rating.toString())
                setAgeRating(data.ageRating)
                setDirector(data.director)
                setSynopsis(data.synopsis)
                setLokasi(data.lokasi)
                setHarga(data.harga ? data.harga.toString() : '')
                setExistingImage(data.image)
            } catch (error) { console.log(error) }
        }
        if (id) fetchMovie()
    }, [id])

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

            const res = await api.put(`/movies/update/${id}`, formData, { withCredentials: true })
            showToast(res.data.message, 'success')
            router.push('/admin/movie')
        } catch (error: any) {
            showToast(error.response.data.message || 'Gagal mengupdate film', 'danger')
        }
    }

    return (
        <div className="card border-0 shadow-sm">
            <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
                <h5 className="mb-0 fw-bold">Edit Film</h5>
                <Link href="/admin/movie" className="btn btn-sm btn-light">← Kembali</Link>
            </div>
            <div className="card-body">
                <form onSubmit={onSubmit}>
                    <div className="row">
                        <div className="col-md-8">
                            <div className="mb-3">
                                <label className="form-label small fw-semibold">Judul Film</label>
                                <input type="text" className="form-control" value={judul} onChange={e => setJudul(e.target.value)} required />
                            </div>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label small fw-semibold">Genre</label>
                                    <input type="text" className="form-control" value={genre} onChange={e => setGenre(e.target.value)} required />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label small fw-semibold">Durasi (Menit)</label>
                                    <input type="number" className="form-control" value={durasi} onChange={e => setDurasi(e.target.value)} required />
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-md-4 mb-3">
                                    <label className="form-label small fw-semibold">Rating (0-10)</label>
                                    <input type="number" step="0.1" min="0" max="10" className="form-control" value={rating} onChange={e => setRating(e.target.value)} required />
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
                                    <input type="text" className="form-control" value={director} onChange={e => setDirector(e.target.value)} required />
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label small fw-semibold">Lokasi Bioskop</label>
                                    <input type="text" className="form-control" value={lokasi} onChange={e => setLokasi(e.target.value)} required />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label small fw-semibold">Harga Tiket (Rp)</label>
                                    <input type="number" className="form-control" value={harga} onChange={e => setHarga(e.target.value)} required />
                                </div>
                            </div>
                            <div className="mb-3">
                                <label className="form-label small fw-semibold">Sinopsis</label>
                                <textarea className="form-control" rows={4} value={synopsis} onChange={e => setSynopsis(e.target.value)} required />
                            </div>
                        </div>
                        <div className="col-md-4">
                            <label className="form-label small fw-semibold">Poster Film</label>
                            {existingImage && !image && (
                                <div className="mb-2">
                                    <Image
                                        src={`${baseURL}/image/${existingImage}`}
                                        width={200}
                                        height={280}
                                        alt="Poster saat ini"
                                        unoptimized
                                        style={{ width: '100%', objectFit: 'cover', borderRadius: 10 }}
                                    />
                                    <p className="text-muted small mt-1">Poster saat ini</p>
                                </div>
                            )}
                            {image && (
                                <div className="mb-2">
                                    <img
                                        src={URL.createObjectURL(image)}
                                        alt="preview"
                                        style={{ width: '100%', maxHeight: 280, objectFit: 'cover', borderRadius: 10 }}
                                    />
                                </div>
                            )}
                            <input type="file" className="form-control" accept="image/*" onChange={handleFileChange} />
                        </div>
                    </div>
                    <div className="d-flex justify-content-end gap-2 mt-2">
                        <Link href="/admin/movie" className="btn btn-light px-4">Batal</Link>
                        <button type="submit" className="btn btn-primary px-4">Simpan Perubahan</button>
                    </div>
                </form>
            </div>
        </div>
    )
}
