"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

interface Store {
  id: string;
  name: string;
  type: string;
  description: string;
  images: string[];
  avgRating: number;
}

export default function HomePage() {
  const router = useRouter();

  const [stores, setStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);
  const [hoveredRating, setHoveredRating] = useState<{ [key: string]: number }>({});

  /* ---------- CHECK SESSION ---------- */
  useEffect(() => {
    fetch("/api/auth/me", { credentials: "include" })
      .then((res) => setLoggedIn(res.ok))
      .catch(() => setLoggedIn(false));

    fetch("/api/stores")
      .then((r) => r.json())
      .then(setStores)
      .finally(() => setLoading(false));
  }, []);

  /* ---------- LOGOUT ---------- */
  async function logout() {
    await fetch("/api/auth/logout", {
      method: "POST",
      credentials: "include",
    });

    setLoggedIn(false);
    router.push("/");
  }

  /* ---------- RATE STORE ---------- */
  async function rateStore(storeId: string, value: number) {
    const res = await fetch("/api/ratings", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ storeId, value }),
    });

    if (res.status === 401) {
      router.push("/login");
      return;
    }

    if (!res.ok) {
      alert("Failed to submit rating");
      return;
    }

    const refreshed = await fetch("/api/stores");
    setStores(await refreshed.json());
  }

  function renderStars(avgRating: number) {
    return [1, 2, 3, 4, 5].map((star) => (
      <span
        key={star}
        className={`text-lg ${
          star <= Math.round(avgRating)
            ? "text-amber-400"
            : "text-gray-200"
        }`}
      >
        ★
      </span>
    ));
  }

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ fontFamily: "'Georgia', serif", backgroundColor: "#f7f5f0" }}
    >
      {/* ───────── HEADER ───────── */}
      <header className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 shadow-2xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <h1 className="text-white font-bold text-xl">
            Store<span className="text-amber-400">Rating</span>App
          </h1>

          <div className="flex gap-3">
            {!loggedIn ? (
              <>
                <button
                  onClick={() => router.push("/login")}
                  className="border border-amber-400 text-amber-400 px-4 py-1 rounded"
                >
                  Login
                </button>
                <button
                  onClick={() => router.push("/register")}
                  className="bg-amber-400 text-slate-900 px-4 py-1 rounded font-semibold"
                >
                  Register
                </button>
              </>
            ) : (
              <button
                onClick={logout}
                className="border border-amber-400 text-amber-400 px-4 py-1 rounded"
              >
                Logout
              </button>
            )}
          </div>
        </div>
        <div className="h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
      </header>

      {/* ───────── MAIN ───────── */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-bold text-slate-800">
            Available Stores
          </h3>
          <span className="bg-slate-800 text-white text-xs px-3 py-1.5 rounded-full">
            {stores.length} stores
          </span>
        </div>

        {loading && (
          <div className="flex justify-center py-24">
            <div className="w-10 h-10 border-4 border-amber-400 border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {stores.map((store) => (
              <div
                key={store.id}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition border"
              >
                {/* IMAGE */}
                <div className="relative h-48">
                  {store.images.length > 0 ? (
                    <Image
                      src={store.images[0]}
                      alt={store.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  ) : (
                    <div className="h-full flex items-center justify-center bg-slate-200">
                      🏪
                    </div>
                  )}
                  <span className="absolute top-3 left-3 bg-slate-900/80 text-white text-xs px-2 py-1 rounded">
                    {store.type}
                  </span>
                </div>

                {/* BODY */}
                <div className="p-5">
                  <h2 className="font-bold text-lg text-slate-800">
                    {store.name}
                  </h2>
                  <p className="text-slate-500 text-sm mt-2">
                    {store.description}
                  </p>

                  <div className="flex items-center gap-2 mt-4">
                    <div className="flex">{renderStars(store.avgRating)}</div>
                    <span className="text-sm font-semibold">
                      {store.avgRating}
                    </span>
                  </div>

                  {/* RATE */}
                  <div className="flex gap-1 justify-center mt-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => rateStore(store.id, star)}
                        onMouseEnter={() =>
                          setHoveredRating((p) => ({
                            ...p,
                            [store.id]: star,
                          }))
                        }
                        onMouseLeave={() =>
                          setHoveredRating((p) => ({
                            ...p,
                            [store.id]: 0,
                          }))
                        }
                        className={`text-2xl ${
                          star <= (hoveredRating[store.id] || 0)
                            ? "text-amber-400"
                            : "text-slate-300"
                        }`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}