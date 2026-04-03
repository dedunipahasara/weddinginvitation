import React from "react";

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">

      {/* 🌄 Background Image with slow zoom */}
      <div className="absolute inset-0 scale-105 animate-slowZoom">
        <img
          src="/images/hero-main.jpeg"
          alt="Se-ri and Yun-su"
          className="w-full h-full object-cover"
        />

        {/* 🌸 Cinematic overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/70"></div>
      </div>

      {/* ✨ Floating soft lights */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute w-3 h-3 bg-white/30 rounded-full top-1/4 left-1/4 animate-float1 blur-sm"></div>
        <div className="absolute w-2 h-2 bg-pink-200/40 rounded-full top-1/3 right-1/4 animate-float2 blur-sm"></div>
        <div className="absolute w-4 h-4 bg-white/20 rounded-full bottom-1/3 left-1/2 animate-float3 blur-md"></div>
      </div>

      {/* 💍 Floating Ring */}
      <div className="absolute top-16 left-1/2 -translate-x-1/2 z-10 animate-pulse">
        <div className="relative w-24 h-24 md:w-32 md:h-32">

          <div className="absolute inset-0 bg-yellow-200/20 blur-3xl rounded-full"></div>

          <div className="relative w-full h-full flex items-center justify-center text-5xl md:text-6xl drop-shadow-lg">
            💍
          </div>

        </div>
      </div>

      {/* 💎 Glass Card */}
      <div className="relative z-10 text-center px-4 animate-fade-in">

        <div className="bg-white/10 backdrop-blur-2xl border border-white/20 p-10 md:p-20 rounded-[50px] shadow-2xl max-w-3xl relative overflow-hidden">

          {/* glow border */}
          <div className="absolute inset-0 rounded-[50px] border border-white/10 blur-sm"></div>

          <span className="text-white tracking-[0.6em] text-xs md:text-sm uppercase mb-6 block font-light">
            A Beautiful Beginning
          </span>

          <h1 className="text-5xl md:text-8xl font-serif text-white mb-6 drop-shadow-xl">
            Se-ri <span className="font-light italic text-4xl md:text-6xl">&</span> Yun-su
          </h1>

          {/* divider */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-[1px] w-14 bg-white/40"></div>
            <span className="text-white text-xl">💍</span>
            <div className="h-[1px] w-14 bg-white/40"></div>
          </div>

          <p className="text-white/90 text-lg md:text-2xl font-serif tracking-[0.25em] italic">
            August 28, 2026
          </p>

        </div>
      </div>

      {/* 👇 Scroll Hint */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 animate-bounce">

        <span className="text-white/60 text-[10px] tracking-[0.4em] uppercase">
          Scroll
        </span>

        <div className="w-[1px] h-16 bg-gradient-to-b from-white/70 to-transparent"></div>
      </div>

    </section>
  );
};

export default Hero;