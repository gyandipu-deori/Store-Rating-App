"use client";

import { useEffect, useState } from "react";

interface Rating {
  id: string;
  value: number;
  user: {
    name: string;
    email: string;
  };
}

interface DashboardData {
  storeName: string;
  address: string;
  averageRating: string;
  ratings: Rating[];
}

export default function StoreOwnerDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchDashboard() {
      try {
        const res = await fetch("/api/store-owner/dashboard", {
          headers: {
            // TEMP: replace with real auth later
            "x-user-id": "REPLACE_WITH_STORE_OWNER_ID",
          },
        });

        if (!res.ok) {
          throw new Error("Failed to load dashboard");
        }

        const json = await res.json();
        setData(json);
      } catch {
        setError("Unable to load store owner dashboard");
      } finally {
        setLoading(false);
      }
    }

    fetchDashboard();
  }, []);

  if (loading) return <p className="p-6">Loading dashboard…</p>;
  if (error) return <p className="p-6 text-red-600">{error}</p>;
  if (!data) return <p className="p-6">No store found</p>;

  return (
    <div className="p-6 max-w-5xl space-y-8">
      <h1 className="text-3xl font-bold">Store Owner Dashboard</h1>

      {/* ---------- STORE INFO ---------- */}
      <div className="border rounded-lg p-6 space-y-2">
        <h2 className="text-xl font-semibold">{data.storeName}</h2>
        <p className="text-gray-600">{data.address}</p>
        <p className="text-lg font-medium">
          ⭐ Average Rating: {data.averageRating}
        </p>
      </div>

      {/* ---------- RATINGS TABLE ---------- */}
      <section>
        <h3 className="text-xl font-semibold mb-3">Customer Ratings</h3>

        {data.ratings.length === 0 ? (
          <p>No ratings yet.</p>
        ) : (
          <div className="overflow-x-auto border rounded">
            <table className="w-full text-left">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-2">Customer</th>
                  <th className="p-2">Email</th>
                  <th className="p-2">Rating</th>
                </tr>
              </thead>
              <tbody>
                {data.ratings.map((r) => (
                  <tr
                    key={r.id}
                    className="border-t hover:bg-gray-50"
                  >
                    <td className="p-2">{r.user.name}</td>
                    <td className="p-2">{r.user.email}</td>
                    <td className="p-2 font-medium">
                      ⭐ {r.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}