"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";


const AUTH_EMAIL = "admin@example.com";
const AUTH_PASSWORD = "123456";

function setCookie(name, value, days = 1) {
  const date = new Date();
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${value}; expires=${date.toUTCString()}; path=/`;
}

function getCookie(name) {
  const cookies = document.cookie.split(";");
  for (let c of cookies) {
    const [key, value] = c.trim().split("=");
    if (key === name) return value;
  }
  return null;
}

// ---------------- LOGIN PAGE ----------------
export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = (e) => {
    e.preventDefault();

    if (email === AUTH_EMAIL && password === AUTH_PASSWORD) {
      setCookie("auth", "true");
      router.push("/items"); // redirect on success
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleLogin} className="bg-white p-6 rounded-xl shadow w-80">
        <h2 className="text-xl font-bold mb-4">Login</h2>

        {error && <p className="text-red-500 mb-2">{error}</p>}

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 rounded mb-3"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 rounded mb-4"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="w-full bg-black text-white py-2 rounded">Login</button>

        <p className="text-sm text-gray-500 mt-3">
          Demo: admin@example.com / 123456
        </p>
      </form>
    </div>
  );
}
