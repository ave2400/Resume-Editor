"use client";
import { useState } from "react";

export default function Home() {
  const [status, setStatus] = useState("");

  async function ping() {
    setStatus("Pinging…");
    const res = await fetch("/api/ping");
    const data = await res.json();
    setStatus(data.message ?? "OK");
  }

  return ( // what the page will return
    <main className="min-h-screen flex items-center justify-center p-6 bg-gray-50"> 
      <div className="max-w-xl w-full bg-white rounded-2x1 shadow p-6">
        <h1 className="text-2x1 font-semibold mb-2">Resume Optimizer</h1>
        <p className="text-sm text-gray-600 mb-4">
          We'll tailor your resume for a job posting.
        </p>
        <button
          onClick={ping}
          className="px-4 py-2 rounded-x1 bg-black text-white cursor-pointer"
        >
          Test API
        </button>
        {status && <p className="mt-3 text-sm text-gray-800">{status}</p>}
      </div>
    </main>
  );
}
