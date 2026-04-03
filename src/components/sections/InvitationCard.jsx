import React from "react";

const InvitationCard = () => {
  const floralPatternUrl =
    "https://i.pinimg.com/736x/37/01/90/3701903fe13662664ba2578e0722d4cc.jpg";

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">

      {/* 🌸 Background Image */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${floralPatternUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      ></div>

      {/* 🌸 Soft Overlay (slightly reduced) */}
      <div className="absolute inset-0 bg-white/30 backdrop-blur-sm"></div>

      {/* 💎 Glass Card */}
      <div className="relative z-10 max-w-2xl w-full">

        <div
          className="
          bg-white/40 backdrop-blur-2xl 
          rounded-[3rem] 
          p-10 md:p-16 
          border border-white/50 
          shadow-[0_8px_30px_rgba(255,182,193,0.3)] 
          text-center
          transition duration-500
          hover:bg-white/50
        "
        >

          {/* Header */}
          <p className="text-xs tracking-[0.4em] uppercase text-[#C9A050] mb-6 font-bold">
            Together with their families
          </p>

          {/* Names */}
          <h1 className="text-4xl md:text-6xl font-serif text-[#722F37] mb-4">
            Se-ri <span className="text-pink-400">&</span> Yun-su
          </h1>

          <p className="italic text-gray-700 mb-10">
            request the honor of your presence
          </p>

          {/* Divider */}
          <div className="my-8 h-[1px] bg-white/60 w-24 mx-auto"></div>

          {/* Date */}
          <div className="mb-10">
            <p className="uppercase tracking-widest text-sm text-gray-600 mb-2">
              Saturday
            </p>

            <h2 className="text-5xl font-serif text-[#722F37]">
              August 28
            </h2>

            <p className="text-gray-600 mt-2">2026</p>
          </div>

          {/* Time */}
          <p className="uppercase tracking-widest text-sm text-[#722F37] mb-8">
            At Four O'Clock in the Afternoon
          </p>

          {/* Venue */}
          <div className="mt-6">
            <p className="text-2xl font-serif text-gray-900">
              Grand Hyatt Seoul
            </p>
            <p className="text-sm uppercase tracking-widest text-[#C9A050] mt-2">
              South Korea
            </p>
          </div>

          {/* ✨ Bottom Decoration */}
          <div className="mt-12 flex justify-center">
            <span className="text-2xl animate-pulse">💖</span>
          </div>

        </div>
      </div>
    </section>
  );
};

export default InvitationCard;