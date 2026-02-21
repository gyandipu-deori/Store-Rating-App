"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Role = "ADMIN" | "USER" | "STORE_OWNER";

interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
}

interface Store {
  id: string;
  name: string;
  email: string;
  averageRating: number;
  ratingCount: number;
}

const roleConfig: Record<Role, { label: string; className: string }> = {
  ADMIN: {
    label: "Admin",
    className: "text-orange-400 border-orange-400/30 bg-orange-400/10",
  },
  USER: {
    label: "User",
    className: "text-blue-400 border-blue-400/30 bg-blue-400/10",
  },
  STORE_OWNER: {
    label: "Store Owner",
    className: "text-violet-400 border-violet-400/30 bg-violet-400/10",
  },
};

export default function AdminDashboardPage() {
  const router = useRouter();

  const [users, setUsers] = useState<User[]>([]);
  const [stores, setStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const [uRes, sRes] = await Promise.all([
        fetch("/api/admin/users", { credentials: "include" }),
        fetch("/api/admin/stores", { credentials: "include" }),
      ]);

      setUsers(await uRes.json());
      setStores(await sRes.json());
      setLoading(false);
    }

    fetchData();
  }, []);

  /* ---------- LOGOUT ---------- */
  async function handleLogout() {
    await fetch("/api/auth/logout", {
      method: "POST",
      credentials: "include",
    });

    router.push("/"); // 🔁 go to home page
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#090e1a] flex flex-col items-center justify-center gap-4">
        <div className="w-9 h-9 rounded-full border-2 border-slate-700 border-t-blue-400 animate-spin" />
        <p className="text-slate-500 text-xs tracking-widest font-mono uppercase">
          Loading dashboard…
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090e1a] text-slate-200 font-mono relative overflow-hidden">
      {/* Background grid */}
      <div
        className="fixed inset-0 opacity-30 pointer-events-none z-0"
        style={{
          backgroundImage:
            "linear-gradient(#1e293b 1px, transparent 1px), linear-gradient(90deg, #1e293b 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto p-8 space-y-10">
        {/* Header */}
        <header className="flex items-center justify-between pb-8 border-b border-slate-800">
          <div className="flex items-center gap-4">
            <span className="text-3xl text-blue-400">⬡</span>
            <div>
              <p className="text-[10px] tracking-[0.2em] text-slate-500 uppercase mb-0.5">
                Control Panel
              </p>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-200 to-blue-400 bg-clip-text text-transparent">
                Admin Dashboard
              </h1>
            </div>
          </div>

          {/* 🔴 Logout Button */}
          <button
            onClick={handleLogout}
            className="text-sm border border-red-500/30 text-red-400 px-4 py-2 rounded hover:bg-red-500/10 transition"
          >
            Logout
          </button>
        </header>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-5">
          <StatCard label="Total Users" value={users.length} icon="👤" accent="blue" />
          <StatCard label="Total Stores" value={stores.length} icon="🏪" accent="violet" />
        </div>

        {/* Users Table */}
        <section className="space-y-3">
          <h2 className="text-[11px] font-semibold tracking-[0.15em] uppercase text-slate-500">
            Users
          </h2>

          <div className="bg-[#0e1525] border border-slate-800 rounded-2xl overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-800">
                  {["Name", "Email", "Role"].map((h) => (
                    <th
                      key={h}
                      className="px-5 py-3 text-[10px] tracking-[0.15em] uppercase text-slate-500 font-medium"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-b border-slate-800/40">
                    <td className="px-5 py-3.5">{user.name}</td>
                    <td className="px-5 py-3.5 text-slate-400 text-sm">
                      {user.email}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${roleConfig[user.role].className}`}
                      >
                        {roleConfig[user.role].label}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Stores Table */}
        <section className="space-y-3">
          <h2 className="text-[11px] font-semibold tracking-[0.15em] uppercase text-slate-500">
            Stores
          </h2>

          <div className="bg-[#0e1525] border border-slate-800 rounded-2xl overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-800">
                  {["Store Name", "Email", "Rating"].map((h) => (
                    <th
                      key={h}
                      className="px-5 py-3 text-[10px] tracking-[0.15em] uppercase text-slate-500 font-medium"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {stores.map((store) => (
                  <tr key={store.id} className="border-b border-slate-800/40">
                    <td className="px-5 py-3.5">
                      <Link
                        href={`/dashboard/admin/stores/${store.id}`}
                        className="hover:text-violet-400"
                      >
                        {store.name}
                      </Link>
                    </td>
                    <td className="px-5 py-3.5 text-slate-400 text-sm">
                      {store.email}
                    </td>
                    <td className="px-5 py-3.5 text-sm">
                      ⭐ {store.averageRating} / 5
                      <span className="text-slate-500 text-xs ml-1">
                        ({store.ratingCount})
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}

/* ── StatCard ── */
function StatCard({
  label,
  value,
  icon,
  accent,
}: {
  label: string;
  value: number;
  icon: string;
  accent: "blue" | "violet";
}) {
  const colors = {
    blue: { border: "border-blue-400/20", value: "text-blue-400" },
    violet: { border: "border-violet-400/20", value: "text-violet-400" },
  }[accent];

  return (
    <div className={`bg-[#0e1525] border ${colors.border} rounded-2xl p-6`}>
      <span className="text-2xl block mb-2">{icon}</span>
      <p className={`text-5xl font-bold ${colors.value}`}>{value}</p>
      <p className="text-[11px] text-slate-500 uppercase tracking-[0.12em]">
        {label}
      </p>
    </div>
  );
}