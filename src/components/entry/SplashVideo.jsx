import React, { useRef, useState, useEffect } from "react";
import { useInviteStore } from "../../store/useInviteStore";
import { FaHeart } from "react-icons/fa";

const SplashVideo = () => {
  const videoRef = useRef(null);
  const openInvite = useInviteStore((state) => state.openInvite);
  const [isReady, setIsReady] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const video = videoRef.current;

    const playVideo = async () => {
      if (!video) return;

      try {
        await video.play();
      } catch (err) {
        console.log("Autoplay blocked, waiting user interaction");
      }
    };

    playVideo();
  }, []);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (video) {
      const percent = (video.currentTime / video.duration) * 100;
      setProgress(percent);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black overflow-hidden">

      {/* ✨ floating particles */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="absolute w-2 h-2 bg-white/30 rounded-full top-1/4 left-1/4 animate-float1 blur-sm"></div>
        <div className="absolute w-1 h-1 bg-pink-200/40 rounded-full top-1/3 right-1/3 animate-float2"></div>
        <div className="absolute w-3 h-3 bg-white/20 rounded-full bottom-1/3 left-1/2 animate-float3 blur-md"></div>
      </div>

      {/* 🌑 Loading Screen */}
      {!isReady && (
        <div className="absolute inset-0 flex items-center justify-center z-50 bg-black">
          <div className="flex flex-col items-center gap-3">
            <span className="loading loading-ring loading-lg text-pink-300"></span>
            <p className="text-white/60 text-xs tracking-[0.3em] uppercase">
              Loading Memory...
            </p>
          </div>
        </div>
      )}

      {/* 🎥 Video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        preload="auto"
        onCanPlay={() => setIsReady(true)}
        onEnded={openInvite}
        onTimeUpdate={handleTimeUpdate}
        className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ${
          isReady ? "opacity-70 scale-105" : "opacity-0 scale-110"
        }`}
      >
        <source src="/videos/intro.mp4" type="video/mp4" />
      </video>

      {/* 🌫️ overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/90" />

      {/* 💎 Content */}
      <div
        className={`relative z-20 text-center px-4 transition-all duration-1000 ${
          isReady ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >

        {/* ❤️ ONLY HEART ICON */}
        <div className="flex justify-center mb-8">
          <div className="relative">

            {/* glow */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-28 h-28 bg-pink-300/20 blur-3xl rounded-full animate-pulse"></div>
            </div>

            {/* heart */}
            <div className="relative w-20 h-20 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl">
              <FaHeart className="text-red-500 text-4xl drop-shadow-lg" />
            </div>

          </div>
        </div>

        {/* Title */}
        <h2 className="text-white font-serif text-3xl md:text-6xl tracking-[0.4em] mb-4 uppercase drop-shadow-xl">
          Our Wedding
        </h2>

        <p className="text-pink-200 font-light tracking-[0.5em] text-sm mb-12 italic">
          SE-RI & YUN-SU
        </p>

        {/* Button */}
        <button
          onClick={openInvite}
          className="group relative px-14 py-4 rounded-full bg-white/10 backdrop-blur-2xl border border-white/30 text-white transition-all hover:bg-white/20 hover:scale-110 active:scale-95 shadow-lg"
        >
          <span className="relative z-10 font-bold tracking-[0.3em] uppercase text-xs">
            Open Invitation
          </span>

          <div className="absolute inset-0 rounded-full bg-pink-300/10 blur-xl opacity-0 group-hover:opacity-100 transition" />
        </button>
      </div>

      {/* 📊 Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-white/10 z-30">
        <div
          className="h-full bg-gradient-to-r from-pink-300 to-purple-400 transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

export default SplashVideo;