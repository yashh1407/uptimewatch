"use client";

import { useState } from "react";
import FileUpload from "@/components/Fileupload";

export default function Home() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  async function checkWebsite() {
    if (!url.trim()) {
      setResult("Please enter a website URL.");
      return;
    }

    setLoading(true);
    setResult("");

    try {
      const response = await fetch("/api/check", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url }),
      });

      const data = await response.json();

      if (!response.ok) {
        setResult(data.error || "Something went wrong.");
      } else if (data.online) {
        setResult(
          `Online — HTTP ${data.statusCode} — Response time: ${data.responseTime} ms`
        );
      } else {
        setResult("Offline — Website could not be reached.");
      }
    } catch {
      setResult("Unable to check this website.");
    }

    setLoading(false);
  }

  return (
    <main className="container">
      <h1>UptimeWatcher</h1>
      <p className="subtitle">Simple website uptime checker</p>

      <div className="check-form">
        <input
          type="text"
          placeholder="Enter website URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />

        <button onClick={checkWebsite} disabled={loading}>
          {loading ? "Checking..." : "Check Status"}
        </button>
      </div>

      {result && <p className="result">{result}</p>}

      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-3">Upload File to S3</h2>
        <FileUpload />
      </div>
    </main>
  );
}