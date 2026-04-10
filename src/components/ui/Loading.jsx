import React, { useState, useEffect } from "react";

const Loading = ({ fullScreen = true, fadeOut = false }) => {
  const [mottoIndex, setMottoIndex] = useState(0);
  const [visible, setVisible] = useState(false);

  const mottoes = [
    "Excellence through Innovation.",
    "Scholarship for a Sustainable Future.",
    "Pioneering Research, Empowering Minds.",
    "Institutional Integrity, Academic Freedom.",
    "Forging Leaders for the Next Century.",
  ];

  useEffect(() => {
    setVisible(true);

    const interval = setInterval(() => {
      setMottoIndex((prev) => (prev + 1) % mottoes.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={clsx(
        "flex flex-col items-center justify-center bg-bg-primary gap-12 overflow-hidden transition-all duration-1000 ease-in-out",
        fadeOut ? "opacity-0 scale-105" : "opacity-100 scale-100",
        fullScreen
          ? "h-screen w-screen fixed inset-0 z-[100]"
          : "h-full w-full py-20",
      )}
    >
      {/* ── Geometric Institutional Matrix ── */}
      <div className="relative flex items-center justify-center">
        {/* Rotating Frames */}
        <div className="absolute w-44 h-44 border border-brand-gold/20 rotate-45 animate-[spin_20s_linear_infinite]" />
        <div className="absolute w-44 h-44 border border-brand-maroon/10 -rotate-45 animate-[spin_28s_linear_infinite]" />

        {/* Glow */}
        <div className="absolute w-64 h-64 bg-brand-gold/5 rounded-full blur-3xl animate-pulse" />

        {/* Emblem */}
        <div
          className="relative bg-white/90 backdrop-blur-md p-10 rounded-sm 
          shadow-[0_20px_60px_rgba(0,0,0,0.15)] 
          border border-brand-gold/20 
          flex flex-col items-center justify-center min-w-[180px]"
        >
          {/* Shine Effect */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent animate-[shine_3s_ease-in-out_infinite]" />
          </div>

          <h1 className="text-brand-maroon font-display text-[48px] font-bold tracking-tighter leading-none mb-1">
            P.A.I.N.
          </h1>

          <div className="w-full h-[0.5px] bg-brand-gold/30 my-2" />

          <p className="text-[10px] font-sans font-bold text-brand-navy uppercase tracking-[0.3em] opacity-60">
            University
          </p>
        </div>

        {/* Status */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap">
          <span className="text-[9px] font-sans font-bold text-slate-300 uppercase tracking-[0.4em] animate-pulse">
            Establishing Secure Uplink
          </span>
        </div>
      </div>

      {/* ── Motto + Progress ── */}
      <div className="text-center space-y-6 max-w-sm">
        {/* Motto */}
        <div className="h-10 flex items-center justify-center">
          <p
            key={mottoIndex}
            className="text-brand-navy font-serif italic text-[18px] opacity-80 animate-[mottoFade_2s_ease]"
          >
            "{mottoes[mottoIndex]}"
          </p>
        </div>

        {/* Progress */}
        <div className="space-y-3">
          <div className="w-64 h-[1.5px] bg-slate-100 mx-auto relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-gold to-transparent animate-[wave_2.5s_linear_infinite]" />
          </div>

          <div className="flex justify-between items-center px-1">
            <p className="text-[9px] font-sans font-bold text-slate-300 uppercase tracking-widest">
              Protocol 2.0
            </p>
            <p className="text-[9px] font-sans font-bold text-brand-gold uppercase tracking-widest animate-pulse">
              Synchronizing
            </p>
          </div>
        </div>

        {/* Footer */}
        <p className="text-slate-400 font-sans text-[11px] opacity-40 uppercase tracking-[0.2em] pt-4">
          Progressive Academy for Innovation • Legal Entity 2024
        </p>
      </div>

      {/* Keyframes */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
          @keyframes shine {
            0% { left: -100%; }
            100% { left: 100%; }
          }

          @keyframes mottoFade {
            0% { opacity: 0; transform: translateY(10px); }
            30% { opacity: 1; transform: translateY(0); }
            80% { opacity: 1; }
            100% { opacity: 0.6; }
          }

          @keyframes wave {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
        `,
        }}
      />
    </div>
  );
};

const clsx = (...classes) => classes.filter(Boolean).join(" ");

export default Loading;
