"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

type Role = "USER" | "STORE_OWNER" | "ADMIN";

interface User {
  id: string;
  name: string;
  email: string;
  address: string;
  role: Role;
}

const ROLE_COLORS: Record<Role, string> = {
  ADMIN: "text-red-400 bg-red-400/10 border-red-400/20",
  STORE_OWNER: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  USER: "text-sky-400 bg-sky-400/10 border-sky-400/20",
};

export default function AdminEditUserPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  /* ---------- Fetch User ---------- */
  useEffect(() => {
    async function fetchUser() {
      const res = await fetch(`/api/admin/users/${id}`);
      const data = await res.json();
      setUser(data);
      setLoading(false);
    }

    fetchUser();
  }, [id]);

  /* ---------- Update ---------- */
  async function handleUpdate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    await fetch(`/api/admin/users/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });

    alert("User updated");
    router.push("/dashboard/admin");
  }

  /* ---------- Delete ---------- */
  async function handleDelete() {
    if (!confirm("Delete this user?")) return;

    await fetch(`/api/admin/users/${id}`, {
      method: "DELETE",
    });

    alert("User deleted");
    router.push("/dashboard/admin");
  }

  /* ---------- Loading ---------- */
  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)", fontFamily: "'Georgia', serif" }}
      >
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-amber-400 border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-400 text-sm tracking-widest uppercase">Loading user…</p>
        </div>
      </div>
    );
  }

  /* ---------- Not Found ---------- */
  if (!user) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)", fontFamily: "'Georgia', serif" }}
      >
        <div className="text-center">
          <p className="text-5xl mb-4">🔍</p>
          <p className="text-white text-lg font-semibold">User not found</p>
          <button
            onClick={() => router.push("/dashboard/admin")}
            className="mt-4 text-amber-400 text-sm hover:underline"
          >
            ← Back to Admin Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen"
      style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #0f172a 100%)",
        fontFamily: "'Georgia', serif",
      }}
    >
      {/* Ambient glow */}
      <div
        className="fixed top-0 left-0 w-96 h-96 rounded-full pointer-events-none opacity-10 blur-3xl"
        style={{ background: "radial-gradient(circle, #f59e0b, transparent)" }}
      />

      {/* ── HEADER ── */}
      <header className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
           
            <div>
              <p className="text-white font-bold text-lg leading-none">
                Store<span className="text-amber-400">Rating</span>App
              </p>
              <p className="text-slate-500 text-xs tracking-widest uppercase leading-none mt-0.5">Admin Panel</p>
            </div>
          </div>
          <button
            onClick={() => router.push("/dashboard/admin")}
            className="text-slate-400 hover:text-amber-400 text-sm transition-colors flex items-center gap-1.5"
          >
            ← Back to Dashboard
          </button>
        </div>
        <div className="h-px bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />
      </header>

      {/* ── MAIN ── */}
      <main className="max-w-xl mx-auto px-6 py-10">

        {/* Page Title */}
        <div className="mb-8 flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Edit User</h1>
            <p className="text-slate-400 text-sm mt-1">Modify user details or remove them from the platform.</p>
          </div>
          {user.role && (
            <span className={`text-xs font-semibold px-3 py-1.5 rounded-full border mt-1 ${ROLE_COLORS[user.role]}`}>
              {user.role}
            </span>
          )}
        </div>

        {/* ── FORM CARD ── */}
        <div
          className="rounded-2xl overflow-hidden"
          style={{
            background: "rgba(255,255,255,0.04)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div className="h-0.5 bg-gradient-to-r from-transparent via-amber-400/60 to-transparent" />

          <form onSubmit={handleUpdate} className="p-6 space-y-5">

            <h2 className="text-white font-semibold text-base flex items-center gap-2 mb-1">
              <span className="text-amber-400"></span> User Information
            </h2>

            {/* Name */}
            <div>
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-widest mb-1.5">
                Full Name
              </label>
              <input
                className="w-full px-4 py-3 rounded-xl text-white text-sm placeholder-slate-600 outline-none transition-all duration-200"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
                placeholder="Full name"
                value={user.name}
                onChange={(e) => setUser({ ...user, name: e.target.value })}
                onFocus={(e) => {
                  e.currentTarget.style.border = "1px solid rgba(251,191,36,0.6)";
                  e.currentTarget.style.background = "rgba(251,191,36,0.04)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.border = "1px solid rgba(255,255,255,0.1)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                }}
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-widest mb-1.5">
                Email Address
              </label>
              <input
                className="w-full px-4 py-3 rounded-xl text-white text-sm placeholder-slate-600 outline-none transition-all duration-200"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
                placeholder="email@example.com"
                type="email"
                value={user.email}
                onChange={(e) => setUser({ ...user, email: e.target.value })}
                onFocus={(e) => {
                  e.currentTarget.style.border = "1px solid rgba(251,191,36,0.6)";
                  e.currentTarget.style.background = "rgba(251,191,36,0.04)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.border = "1px solid rgba(255,255,255,0.1)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                }}
                required
              />
            </div>

            {/* Address */}
            <div>
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-widest mb-1.5">
                Address
              </label>
              <input
                className="w-full px-4 py-3 rounded-xl text-white text-sm placeholder-slate-600 outline-none transition-all duration-200"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
                placeholder="Street, City, State…"
                value={user.address}
                onChange={(e) => setUser({ ...user, address: e.target.value })}
                onFocus={(e) => {
                  e.currentTarget.style.border = "1px solid rgba(251,191,36,0.6)";
                  e.currentTarget.style.background = "rgba(251,191,36,0.04)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.border = "1px solid rgba(255,255,255,0.1)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                }}
                required
              />
            </div>

            {/* Role */}
            <div>
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-widest mb-1.5">
                Role
              </label>
              <div className="relative">
                <select
                  aria-label="User Role"
                  className="w-full px-4 py-3 rounded-xl text-white text-sm outline-none transition-all duration-200 appearance-none cursor-pointer"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
                  value={user.role}
                  onChange={(e) => setUser({ ...user, role: e.target.value as Role })}
                  onFocus={(e) => {
                    e.currentTarget.style.border = "1px solid rgba(251,191,36,0.6)";
                    e.currentTarget.style.background = "rgba(251,191,36,0.04)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.border = "1px solid rgba(255,255,255,0.1)";
                    e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                  }}
                >
                  <option value="USER" style={{ background: "#1e293b" }}>USER</option>
                  <option value="STORE_OWNER" style={{ background: "#1e293b" }}>STORE_OWNER</option>
                  <option value="ADMIN" style={{ background: "#1e293b" }}>ADMIN</option>
                </select>
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none text-xs">▼</span>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-white/5 pt-2" />

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 py-3.5 rounded-xl font-bold text-slate-900 text-sm tracking-wide transition-all duration-200"
                style={{ background: "linear-gradient(135deg, #f59e0b, #fbbf24)", boxShadow: "0 4px 20px rgba(251,191,36,0.3)" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-1px)";
                  e.currentTarget.style.boxShadow = "0 8px 28px rgba(251,191,36,0.45)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 4px 20px rgba(251,191,36,0.3)";
                }}
              >
                Update User →
              </button>

              {user.role !== "ADMIN" && (
                <button
                  type="button"
                  onClick={handleDelete}
                  className="px-5 py-3.5 rounded-xl font-bold text-red-400 text-sm tracking-wide transition-all duration-200"
                  style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.25)" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(239,68,68,0.2)";
                    e.currentTarget.style.border = "1px solid rgba(239,68,68,0.5)";
                    e.currentTarget.style.transform = "translateY(-1px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(239,68,68,0.1)";
                    e.currentTarget.style.border = "1px solid rgba(239,68,68,0.25)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  🗑 Delete
                </button>
              )}
            </div>

          </form>
        </div>

        {/* Warning note for non-admin delete */}
        {user.role !== "ADMIN" && (
          <p className="text-slate-600 text-xs text-center mt-4">
           
          </p>
        )}

      </main>

      {/* ── FOOTER ── */}
      <footer className="border-t border-white/5 mt-10">
        <div className="max-w-4xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-slate-600 text-xs">© {new Date().getFullYear()} StoreRatingApp · Assam Downtown University</p>
          <p className="text-slate-700 text-xs">Built by GYANDIPU</p>
        </div>
      </footer>
    </div>
  );
}