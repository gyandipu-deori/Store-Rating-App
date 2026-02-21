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

  if (loading) return <p className="p-6">Loading…</p>;
  if (!user) return <p>User not found</p>;

  return (
    <div className="p-6 max-w-xl space-y-6">
      <h1 className="text-2xl font-bold">Edit User</h1>

      <form onSubmit={handleUpdate} className="space-y-4">
        <input
          className="border p-2 w-full"
          placeholder="Name"
          value={user.name}
          onChange={(e) =>
            setUser({ ...user, name: e.target.value })
          }
          required
        />

        <input
          className="border p-2 w-full"
          placeholder="Email"
          type="email"
          value={user.email}
          onChange={(e) =>
            setUser({ ...user, email: e.target.value })
          }
          required
        />

        <input
          className="border p-2 w-full"
          placeholder="Address"
          value={user.address}
          onChange={(e) =>
            setUser({ ...user, address: e.target.value })
          }
          required
        />

        <select
          aria-label="User Role"
          className="border p-2 w-full"
          value={user.role}
          onChange={(e) =>
            setUser({
              ...user,
              role: e.target.value as Role,
            })
          }
        >
          <option value="USER">USER</option>
          <option value="STORE_OWNER">STORE_OWNER</option>
          <option value="ADMIN">ADMIN</option>
        </select>

        <div className="flex gap-2">
          <button
            type="submit"
            className="bg-black text-white px-4 py-2"
          >
            Update User
          </button>

          {user.role !== "ADMIN" && (
            <button
              type="button"
              onClick={handleDelete}
              className="bg-red-600 text-white px-4 py-2"
            >
              Delete User
            </button>
          )}
        </div>
      </form>
    </div>
  );
}