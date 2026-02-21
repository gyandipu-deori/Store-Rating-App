"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
  });

  async function submit() {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (!res.ok) {
      alert("Registration failed");
      return;
    }

    // ✅ Back to home after register
    router.push("/");
  }

  return (
    <div className="max-w-md mx-auto mt-24 space-y-3">
      <h1 className="text-xl font-bold">Register</h1>

      {Object.keys(form).map((k) => (
        <input
          key={k}
          placeholder={k}
          type={k === "password" ? "password" : "text"}
          className="border p-2 w-full"
          onChange={(e) =>
            setForm({ ...form, [k]: e.target.value })
          }
        />
      ))}

      <button
        onClick={submit}
        className="bg-black text-white p-2 w-full"
      >
        Register
      </button>
    </div>
  );
}