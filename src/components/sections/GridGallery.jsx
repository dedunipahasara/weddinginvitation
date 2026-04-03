import React from "react";
import ImageCard from "../ui/ImageCard";

const GridGallery = () => {
  const floralPatternUrl =
    "https://i.pinimg.com/736x/37/01/90/3701903fe13662664ba2578e0722d4cc.jpg";

  const galleryItems = [
    {
      src: "/images/gallery/photo1.jpeg",
      alt: "Walking together",
      caption: "A Beautiful Day",
      gridClass: "md:col-span-2 md:row-span-2",
    },
    {
      src: "/images/gallery/photo2.jpeg",
      alt: "Close moment",
      caption: "Pure Joy",
    },
    {
      src: "/images/couple-portrait.jpeg",
      alt: "Portrait",
      caption: "Together Forever",
      gridClass: "md:row-span-2",
    },
    {
      src: "/images/story-1.jpeg",
      alt: "First meeting",
      caption: "The Beginning",
    },
    {
      src: "/images/story-2.jpeg",
      alt: "Sunset",
      caption: "Golden Hour",
    },
  ];

  return (
    <section className="relative py-32 overflow-hidden bg-[#FFF0F5]">

      {/* 🌸 Soft rosa pata background */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url(${floralPatternUrl})`,
          backgroundSize: "420px",
          backgroundRepeat: "repeat",
          filter: "saturate(1.2) contrast(0.9)",
        }}
      ></div>

      {/* 💗 extra pink glow overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-pink-100/30 via-transparent to-pink-50/40"></div>

      {/* 🌸 top fade */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#FFF0F5] to-transparent"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">

        {/* 💎 Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-serif text-[#8B3A62] italic mb-4">
            Captured Moments
          </h2>

          <div className="flex justify-center items-center gap-3">
            <div className="h-[1px] w-10 bg-pink-300"></div>
            <span className="text-pink-400">♥</span>
            <div className="h-[1px] w-10 bg-pink-300"></div>
          </div>
        </div>

        {/* 📸 GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[260px]">

          {galleryItems.map((item, index) => (
            <div
              key={index}
              className={`
                relative group overflow-hidden
                rounded-[2.2rem]
                border border-pink-200/40
                bg-white/30 backdrop-blur-xl
                shadow-md
                ${item.gridClass || ""}
              `}
            >

              {/* 💗 soft glow */}
              <div className="absolute -inset-10 bg-pink-200/20 blur-3xl opacity-0 group-hover:opacity-100 transition duration-700"></div>

              {/* 📸 image */}
              <ImageCard
                src={item.src}
                alt={item.alt}
                caption={item.caption}
                className="
                  w-full h-full object-cover
                  transition duration-700
                  group-hover:scale-105
                "
              />

              {/* 🌸 caption glass */}
              <div className="absolute bottom-0 left-0 right-0 p-4 
                              bg-gradient-to-t from-pink-900/40 to-transparent">

                <p className="text-white text-sm tracking-wide font-light">
                  {item.caption}
                </p>

              </div>

            </div>
          ))}

        </div>

        {/* 💖 quote */}
        <div className="mt-24 text-center">
          <p className="font-serif italic text-[#8B3A62]/80 text-xl">
            "Every picture holds a piece of our forever..."
          </p>
          <div className="mt-4 text-pink-400 text-lg">💖</div>
        </div>

      </div>
    </section>
  );
};

export default GridGallery;