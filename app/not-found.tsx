import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6 sm:p-24 bg-brand-dark">
      {/* Background Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] opacity-20 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(255,107,44,0.15) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-md">
        <h1 className="text-[120px] font-black text-white/5 leading-none mb-4 select-none">
          404
        </h1>
        
        <h2 className="text-3xl font-black text-white mb-4">
          Off <span className="text-gradient">Course</span>
        </h2>
        
        <p className="text-gray-400 text-lg mb-10 leading-relaxed">
          The page you're looking for doesn't exist or has been moved to a different track.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="group flex items-center gap-2 px-8 py-3.5 bg-brand-orange text-white font-bold rounded-xl shadow-[0_4px_20px_rgba(255,107,44,0.3)] hover:shadow-[0_8px_30px_rgba(255,107,44,0.45)] hover:-translate-y-0.5 transition-all duration-300"
          >
            <Home className="w-5 h-5 group-hover:scale-110 transition-transform" />
            Return Home
          </Link>
          
          <Link
            href="javascript:history.back()"
            className="flex items-center gap-2 px-8 py-3.5 bg-white/5 text-gray-300 font-bold rounded-xl border border-white/10 hover:bg-white/10 hover:text-white transition-all duration-300"
          >
            <ArrowLeft className="w-5 h-5" />
            Go Back
          </Link>
        </div>
      </div>
    </div>
  );
}
