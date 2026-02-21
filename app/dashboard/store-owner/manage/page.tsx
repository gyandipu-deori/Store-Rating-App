"use client";
import { useRouter } from "next/navigation";

import { useEffect, useState } from "react";

interface Store {
  id: string;
  name: string;
  type: string;
  description: string;
  images: string[];
}

const EMPTY_STORE: Store = {
  id: "",
  name: "",
  type: "",
  description: "",
  images: [],
};

const MAX_IMAGES = 5;
const MAX_SIZE_MB = 1;

export default function StoreOwnerManagePage() {
  const router = useRouter();
  const [store, setStore] = useState<Store>(EMPTY_STORE);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  async function handleLogout() {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
    } catch (err) {
      console.error("Logout failed", err);
    } finally {
      router.push("/");
    }
  }
  /* ---------- FETCH STORE ---------- */
  useEffect(() => {
    async function fetchStore() {
      try {
        const res = await fetch("/api/store-owner/store", {
          credentials: "include",
        });

        if (!res.ok) {
          const text = await res.text();
          console.error("Fetch store failed:", text);
          return;
        }

        const data = await res.json();

        setStore({
          id: data.id ?? "",
          name: data.name ?? "",
          type: data.type ?? "",
          description: data.description ?? "",
          images: Array.isArray(data.images) ? data.images : [],
        });
      } catch (err) {
        console.error("Failed to load store", err);
      } finally {
        setLoading(false);
      }
    }

    fetchStore();
  }, []);

  /* ---------- SAVE STORE DETAILS ---------- */
  async function handleSave() {
    try {
      const res = await fetch("/api/store-owner/store", {
        method: "PUT",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: store.name,
          type: store.type,
          description: store.description,
        }),
      });

      if (!res.ok) {
        const text = await res.text();
        console.error("Save failed:", text);
        alert("Failed to save store details");
        return;
      }

      alert("Store details saved successfully");
    } catch (err) {
      console.error(err);
      alert("Save error");
    }
  }

  /* ---------- IMAGE UPLOAD ---------- */
  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    if (files.length > MAX_IMAGES) {
      alert("Maximum 5 images allowed");
      return;
    }

    for (const file of Array.from(files)) {
      if (file.size > MAX_SIZE_MB * 1024 * 1024) {
        alert("Each image must be under 1 MB");
        return;
      }
    }

    const formData = new FormData();
    Array.from(files).forEach((file) => formData.append("images", file));

    setUploading(true);

    try {
      const res = await fetch("/api/store-owner/upload", {
        method: "POST",
        body: formData,
        credentials: "include",
      });

      if (!res.ok) {
        const text = await res.text();
        console.error("Upload failed:", text);
        alert("Upload failed");
        return;
      }

      const data = await res.json();

      if (Array.isArray(data.images)) {
        setStore((prev) => ({ ...prev, images: data.images }));
        alert("Upload completed");
      } else {
        alert("Upload response invalid");
      }
    } catch (err) {
      console.error(err);
      alert("Upload error");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  /* ---------- LOADING ---------- */
  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)", fontFamily: "'Georgia', serif" }}
      >
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-amber-400 border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-400 text-sm tracking-widest uppercase">Loading your store…</p>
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
        className="fixed top-0 right-0 w-96 h-96 rounded-full pointer-events-none opacity-10 blur-3xl"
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
              <p className="text-slate-500 text-xs tracking-widest uppercase leading-none mt-0.5">Owner Dashboard</p>
            </div>
          </div>
           <button
            onClick={handleLogout}
            className="text-xs text-red-400 bg-slate-800 border border-red-400/30 px-3 py-1.5 rounded-full tracking-wide hover:bg-red-400/10 transition"
          >
            Logout
          </button>
        </div>
        <div className="h-px bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />
      </header>
      

      {/* ── MAIN ── */}
      <main className="max-w-4xl mx-auto px-6 py-10">

        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white tracking-tight">Manage Your Store</h1>
          <p className="text-slate-400 text-sm mt-1">Update your store details and images below.</p>
        </div>

        <div className="space-y-6">

          {/* ── STORE DETAILS CARD ── */}
          <div
            className="rounded-2xl overflow-hidden"
            style={{
              background: "rgba(255,255,255,0.04)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div className="h-0.5 bg-gradient-to-r from-transparent via-amber-400/60 to-transparent" />
            <div className="p-6 space-y-5">
              <h2 className="text-white font-semibold text-base flex items-center gap-2">
                <span className="text-amber-400">✦</span> Store Details
              </h2>

              {/* Store Name */}
              <div>
                <label className="block text-slate-400 text-xs font-semibold uppercase tracking-widest mb-1.5">
                  Store Name
                </label>
                <input
                  className="w-full px-4 py-3 rounded-xl text-white text-sm placeholder-slate-600 outline-none transition-all duration-200"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
                  placeholder="e.g. Sunrise Grocery"
                  value={store.name}
                  onChange={(e) => setStore({ ...store, name: e.target.value })}
                  onFocus={(e) => {
                    e.currentTarget.style.border = "1px solid rgba(251,191,36,0.6)";
                    e.currentTarget.style.background = "rgba(251,191,36,0.04)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.border = "1px solid rgba(255,255,255,0.1)";
                    e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                  }}
                />
              </div>

              {/* Store Type */}
              <div>
                <label className="block text-slate-400 text-xs font-semibold uppercase tracking-widest mb-1.5">
                  Store Type
                </label>
                <input
                  className="w-full px-4 py-3 rounded-xl text-white text-sm placeholder-slate-600 outline-none transition-all duration-200"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
                  placeholder="e.g. Electronics, Grocery, Fashion…"
                  value={store.type}
                  onChange={(e) => setStore({ ...store, type: e.target.value })}
                  onFocus={(e) => {
                    e.currentTarget.style.border = "1px solid rgba(251,191,36,0.6)";
                    e.currentTarget.style.background = "rgba(251,191,36,0.04)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.border = "1px solid rgba(255,255,255,0.1)";
                    e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                  }}
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-slate-400 text-xs font-semibold uppercase tracking-widest mb-1.5">
                  Description
                </label>
                <textarea
                  className="w-full px-4 py-3 rounded-xl text-white text-sm placeholder-slate-600 outline-none transition-all duration-200 resize-none"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
                  placeholder="Describe your store to help customers find you…"
                  rows={4}
                  value={store.description}
                  onChange={(e) => setStore({ ...store, description: e.target.value })}
                  onFocus={(e) => {
                    e.currentTarget.style.border = "1px solid rgba(251,191,36,0.6)";
                    e.currentTarget.style.background = "rgba(251,191,36,0.04)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.border = "1px solid rgba(255,255,255,0.1)";
                    e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                  }}
                />
              </div>
            </div>
          </div>

          {/* ── IMAGE UPLOAD CARD ── */}
          <div
            className="rounded-2xl overflow-hidden"
            style={{
              background: "rgba(255,255,255,0.04)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div className="h-0.5 bg-gradient-to-r from-transparent via-amber-400/60 to-transparent" />
            <div className="p-6">
              <h2 className="text-white font-semibold text-base flex items-center gap-2 mb-5">
                <span className="text-amber-400">✦</span> Store Images
                <span className="ml-auto text-xs text-slate-500 font-normal bg-slate-800 border border-slate-700 px-2.5 py-1 rounded-full">
                  {store.images.length} / {MAX_IMAGES}
                </span>
              </h2>

              {/* Upload Input */}
              <label
                htmlFor="store-images"
                className="flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed cursor-pointer transition-all duration-200 py-10 group"
                style={{ borderColor: "rgba(251,191,36,0.25)" }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(251,191,36,0.6)")}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(251,191,36,0.25)")}
              >
                <div className="w-12 h-12 rounded-full bg-amber-400/10 flex items-center justify-center group-hover:bg-amber-400/20 transition-colors">
                  <span className="text-2xl">📷</span>
                </div>
                <div className="text-center">
                  <p className="text-white text-sm font-medium">Click to upload images</p>
                  <p className="text-slate-500 text-xs mt-1">Max {MAX_IMAGES} images · Under {MAX_SIZE_MB}MB each</p>
                </div>
                <span className="text-xs text-amber-400 bg-amber-400/10 border border-amber-400/20 px-3 py-1 rounded-full">
                  Browse Files
                </span>
                <input
                  id="store-images"
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={handleImageUpload}
                />
              </label>

              {/* Uploading indicator */}
              {uploading && (
                <div className="flex items-center gap-3 mt-4 bg-amber-400/10 border border-amber-400/20 rounded-xl px-4 py-3">
                  <div className="w-4 h-4 border-2 border-amber-400 border-t-transparent rounded-full animate-spin flex-shrink-0" />
                  <p className="text-amber-400 text-sm">Uploading images…</p>
                </div>
              )}

              {/* Image Grid */}
              {store.images.length > 0 && (
                <div className="grid grid-cols-3 gap-3 mt-5">
                  {store.images.map((img, index) => (
                    <div key={index} className="relative group rounded-xl overflow-hidden">
                      <img
                        src={img}
                        alt={`Store image ${index + 1}`}
                        className="h-28 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-slate-900/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="text-white text-xs font-semibold bg-black/50 px-2 py-1 rounded-full">
                          #{index + 1}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* ── SAVE BUTTON ── */}
          <button
            onClick={handleSave}
            className="w-full py-4 rounded-2xl font-bold text-slate-900 text-sm tracking-wide transition-all duration-200"
            style={{
              background: "linear-gradient(135deg, #f59e0b, #fbbf24)",
              boxShadow: "0 4px 24px rgba(251,191,36,0.35)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 8px 32px rgba(251,191,36,0.5)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 24px rgba(251,191,36,0.35)";
            }}
          >
            Save Store Details →
          </button>

        </div>
      </main>

      {/* ── FOOTER ── */}
      <footer className="border-t border-white/5 mt-10">
        <div className="max-w-4xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-slate-600 text-xs">
            © {new Date().getFullYear()} StoreRatingApp · Assam Downtown University
          </p>
          <p className="text-slate-700 text-xs">Built by GYANDIPU</p>
        </div>
      </footer>
    </div>
  );
}