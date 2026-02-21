"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Role = "ADMIN" | "STORE_OWNER" | "USER";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  /* ---------- AUTO REDIRECT IF LOGGED IN ---------- */
  useEffect(() => {
    async function checkSession() {
      try {
        const res = await fetch("/api/auth/me", {
          credentials: "include",
        });

        if (!res.ok) return;

        const data: { role: Role } = await res.json();

        if (data.role === "ADMIN") {
          router.replace("/dashboard/admin");
        } else if (data.role === "STORE_OWNER") {
          router.replace("/dashboard/store-owner/manage");
        } else {
          router.replace("/");
        }
      } catch {
        // ignore
      }
    }

    checkSession();
  }, [router]);

  /* ---------- LOGIN ---------- */
  async function login() {
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data?.error || "Login failed");
        return;
      }

      if (data.role === "ADMIN") {
        router.push("/dashboard/admin");
      } else if (data.role === "STORE_OWNER") {
        router.push("/dashboard/store-owner/manage");
      } else {
        router.push("/");
      }
    } catch (err) {
      console.error(err);
      setError("Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)",
        fontFamily: "'Georgia', serif",
      }}
    >
      {/* Background decorative blobs */}
      <div
        className="absolute top-0 left-0 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #f59e0b, transparent)", top: "-4rem", left: "-4rem" }}
      />
      <div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #f59e0b, transparent)", bottom: "-4rem", right: "-4rem" }}
      />

      <div className="w-full max-w-md relative">

        {/* Card */}
        <div
          className="rounded-3xl overflow-hidden shadow-2xl"
          style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.08)" }}
        >

          {/* Card Top Accent */}
          <div className="h-1 w-full bg-gradient-to-r from-transparent via-amber-400 to-transparent" />

          <div className="px-8 pt-10 pb-10">

            {/* Logo + Brand */}
            <div className="flex flex-col items-center mb-8">
             
              <h1 className="text-white font-bold text-2xl tracking-tight">
                Store<span className="text-amber-400">Rating</span>App
              </h1>
              <p className="text-slate-400 text-sm mt-1 tracking-widest uppercase" style={{ fontSize: "0.7rem" }}>
                Sign in to your account
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="flex items-center gap-2.5 bg-red-500/10 border border-red-500/30 text-red-400 text-sm px-4 py-3 rounded-xl mb-6">
                <span className="text-base">⚠️</span>
                <span>{error}</span>
              </div>
            )}

            {/* Form Fields */}
            <div className="space-y-4">

              {/* Email */}
              <div>
                <label className="block text-slate-400 text-xs font-semibold uppercase tracking-widest mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-base">✉</span>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-4 py-3 rounded-xl text-white text-sm placeholder-slate-600 outline-none transition-all duration-200"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)",
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.border = "1px solid rgba(251,191,36,0.6)";
                      e.currentTarget.style.background = "rgba(251,191,36,0.05)";
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.border = "1px solid rgba(255,255,255,0.1)";
                      e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                    }}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-slate-400 text-xs font-semibold uppercase tracking-widest mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-base">🔒</span>
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-12 py-3 rounded-xl text-white text-sm placeholder-slate-600 outline-none transition-all duration-200"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)",
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.border = "1px solid rgba(251,191,36,0.6)";
                      e.currentTarget.style.background = "rgba(251,191,36,0.05)";
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.border = "1px solid rgba(255,255,255,0.1)";
                      e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                    }}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && login()}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-amber-400 transition-colors text-sm"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

            </div>

            {/* Login Button */}
            <button
              onClick={login}
              disabled={loading}
              className="w-full mt-7 py-3.5 rounded-xl font-bold text-slate-900 text-sm tracking-wide transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden"
              style={{
                background: loading
                  ? "rgba(251,191,36,0.5)"
                  : "linear-gradient(135deg, #f59e0b, #fbbf24)",
                boxShadow: loading ? "none" : "0 4px 24px rgba(251,191,36,0.35)",
              }}
              onMouseEnter={(e) => {
                if (!loading) e.currentTarget.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-slate-900/40 border-t-slate-900 rounded-full animate-spin inline-block" />
                  Signing in…
                </span>
              ) : (
                "Sign In →"
              )}
            </button>

            {/* Divider */}
            <div className="flex items-center gap-3 my-6">
              <div className="flex-1 h-px bg-slate-700" />
              <span className="text-slate-600 text-xs tracking-widest uppercase">secure login</span>
              <div className="flex-1 h-px bg-slate-700" />
            </div>

            {/* Footer note */}
            <p className="text-center text-slate-600 text-xs">
              Protected by end-to-end encryption &nbsp;🔐
            </p>

          </div>
        </div>

        {/* Below card brand note */}
        <p className="text-center text-slate-600 text-xs mt-6 tracking-wide">
          © {new Date().getFullYear()} StoreRatingApp · GYANDIPU
        </p>

      </div>
    </div>
  );
}