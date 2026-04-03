import React from "react";

const PatternBag = ({ children, className = "" }) => {
  const floralPatternUrl =
    "https://i.pinimg.com/736x/37/01/90/3701903fe13662664ba2578e0722d4cc.jpg";

  return (
    <div className={`relative w-full ${className}`}>

      {/* 🌸 Background Pattern */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `url(${floralPatternUrl})`,
          backgroundSize: "400px",
          backgroundRepeat: "repeat",
        }}
      ></div>

      {/* 🌸 Top fade */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#FFF5F8] to-transparent"></div>

      {/* 🌸 Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#FFFAF5] to-transparent"></div>

      {/* 📜 Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default PatternBag;