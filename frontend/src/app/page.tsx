"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("Backend se jawab aa raha hai...");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/")
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch(() => setMessage("Backend band hai, pehle use chalao"));
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">InsightLens</h1>
      <p className="text-lg">{message}</p>
    </main>
  );
}