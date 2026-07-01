"use client";

import Link from "next/link";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "../../lib/axios";
import { showToast } from "@/components/toast/toast";

export default function Register() {
  const router = useRouter();
  const [nama, setNama] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const res = await api.post('/auth/register', {
        nama,
        email,
        password
      });
      showToast(res.data.message, 'success')
      router.push('/')
    } catch (error: any) {
      showToast(error.response.data.message || 'Registrasi gagal', "danger");
    }
  }

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div
        className="card border-0 shadow"
        style={{ width: "100%", maxWidth: "400px", borderRadius: "12px" }}
      >
        <div className="card-body p-4 p-md-5">
          <div className="d-flex align-items-center justify-content-center flex-column">
            <h5 className="fw-bold mb-1">Register</h5>
            <p className="text-muted small mb-4">Buat Akun Bioskop</p>
          </div>

          <form onSubmit={onSubmit}>
            <div className="mb-3">
              <label className="form-label small fw-semibold">Nama Lengkap</label>
              <input
                type="text"
                name="nama"
                className="form-control form-control-sm py-2"
                placeholder="Masukkan Nama Lengkap"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                suppressHydrationWarning={true}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label small fw-semibold">Email</label>
              <input
                type="email"
                name="email"
                className="form-control form-control-sm py-2"
                placeholder="Masukkan Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                suppressHydrationWarning={true}
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label small fw-semibold">Password</label>
              <input
                type="password"
                name="password"
                className="form-control form-control-sm py-2"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                suppressHydrationWarning={true}
                required
              />
            </div>

            <button
              type="submit"
              className="btn w-100 py-2 text-white fw-semibold"
              style={{ background: "#10b981", borderRadius: "8px" }}
              suppressHydrationWarning={true}
            >
              Daftar
            </button>
          </form>

          <p className="text-center text-muted small mt-4 mb-0">
            Sudah punya akun?
          </p>
          <Link
            href="/"
            className="btn w-100 py-2 text-white fw-semibold mt-2 text-decoration-none text-center"
            style={{ background: "#6c757d", borderRadius: "8px" }}
          >
            Masuk
          </Link>
        </div>
      </div>
    </div>
  );
}
