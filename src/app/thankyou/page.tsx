"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function ThankYouPage() {
  const router = useRouter();
  const [seconds, setSeconds] = useState(5);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prev) => (prev > 1 ? prev - 1 : 1));
    }, 1000);

    const timer = setTimeout(() => {
      router.push("/");
    }, 5000);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [router]);

  return (
    <div
      className="d-flex flex-column justify-content-center align-items-center min-vh-100 text-center px-3"
      style={{
        background: "linear-gradient(135deg, #f0f4ff 0%, #eef2ff 100%)",
      }}
    >
      <div
        className="card shadow-lg border-0 p-4 p-md-5"
        style={{ borderRadius: "1.5rem", maxWidth: "560px", width: "100%", background: "#ffffff" }}
      >
        <div className="card-body">
          <div
            className="d-inline-flex justify-content-center align-items-center mb-4"
            style={{
              width: "88px",
              height: "88px",
              borderRadius: "50%",
              background: "#ecfdf5",
              color: "#10b981",
            }}
          >
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>

          <h2 className="fw-bold mb-3" style={{ color: "#182C74", fontSize: "28px" }}>
            Thank You!
          </h2>
          <p className="lead text-muted mb-4" style={{ fontSize: "16px", lineHeight: "1.6" }}>
            Your details have been successfully submitted. Our academic counselor will get in touch with you shortly.
          </p>

          <Link
            href="/"
            className="btn btn-lg px-5 text-white fw-semibold"
            style={{
              borderRadius: "50px",
              backgroundColor: "#182C74",
              border: "none",
              boxShadow: "0 4px 14px rgba(24, 44, 116, 0.25)",
            }}
          >
            Back to Home
          </Link>
        </div>
      </div>

      <p className="mt-4 small" style={{ color: "#64748b" }}>
        Redirecting to homepage in {seconds} seconds...
      </p>
    </div>
  );
}
