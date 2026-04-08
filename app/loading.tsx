export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-dark/80 backdrop-blur-md">
      <div className="relative flex flex-col items-center gap-6">
        {/* Animated Rings */}
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 border-2 border-brand-orange/20 rounded-full" />
          <div className="absolute inset-0 border-t-2 border-brand-orange rounded-full animate-spin" />
        </div>
        
        {/* Glowing Pulse */}
        <div 
          className="absolute -top-1/2 left-1/2 -translate-x-1/2 w-48 h-48 opacity-20 pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(255,107,44,0.4) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
          aria-hidden="true"
        />
        
        <div className="flex flex-col items-center">
          <span className="text-white font-black tracking-widest text-xs uppercase opacity-80 mb-1">
            Apex
          </span>
          <div className="h-[1px] w-8 bg-brand-orange/40" />
        </div>
      </div>
    </div>
  );
}
