"use client";

import { useEffect } from "react";
import { AlertCircle, RefreshCw, Home } from "lucide-react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service in production (e.g., Sentry)
    console.error("System Failure Detected:", error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6 sm:p-24 bg-brand-dark overflow-hidden">
      {/* Background Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] opacity-10 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, rgba(59,130,246,0.3) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-lg">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-brand-orange/10 border border-brand-orange/20 mb-8">
          <AlertCircle className="w-10 h-10 text-brand-orange" />
        </div>

        <h1 className="text-3xl sm:text-4xl font-black text-white mb-4">
          System <span className="text-gradient">Recovery</span>
        </h1>
        
        <p className="text-gray-400 text-lg mb-4 leading-relaxed">
          An unexpected interruption occurred in the application logic. 
          We've isolated the failure to protect your data.
        </p>

        {error.digest && (
          <div className="inline-block px-3 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] font-mono text-gray-500 mb-10">
            Error ID: {error.digest}
          </div>
        )}
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => reset()}
            className="group flex items-center gap-2 px-8 py-3.5 bg-brand-orange text-white font-bold rounded-xl shadow-[0_4px_20px_rgba(255,107,44,0.3)] hover:shadow-[0_8px_30px_rgba(255,107,44,0.45)] hover:-translate-y-0.5 transition-all duration-300"
          >
            <RefreshCw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
            Try Again
          </button>
          
          <Link
            href="/"
            className="flex items-center gap-2 px-8 py-3.5 bg-white/5 text-gray-300 font-bold rounded-xl border border-white/10 hover:bg-white/10 hover:text-white transition-all duration-300"
          >
            <Home className="w-5 h-5" />
            Go to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
