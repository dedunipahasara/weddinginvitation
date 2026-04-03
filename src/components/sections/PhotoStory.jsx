import React from "react";

const PhotoStory = () => {
  const floralPatternUrl =
    "https://i.pinimg.com/736x/37/01/90/3701903fe13662664ba2578e0722d4cc.jpg";

  const stories = [
    {
      title: "The First Meeting",
      desc:
        "In a world of billions, our paths crossed in the most unexpected way. It felt like destiny had already written our story.",
      img: "/images/story-1.jpeg",
      reverse: false,
    },
    {
      title: "Growing Together",
      desc:
        "Through every season, we built a life full of love, laughter, and dreams that brought us closer every day.",
      img: "/images/story-2.jpeg",
      reverse: true,
    },
  ];

  return (
    <section className="relative py-32 overflow-hidden bg-[#FFF5F8]">

      {/* 🌸 Soft Background Pattern */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url(${floralPatternUrl})`,
          backgroundSize: "380px",
          backgroundRepeat: "repeat",
        }}
      ></div>

      {/* 💖 Soft top fade */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#FFF5F8] to-transparent"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">

        {/* 💎 Header */}
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-6xl font-serif text-[#722F37] italic mb-4">
            Our Story
          </h2>

          <div className="flex items-center justify-center gap-3">
            <div className="h-[1px] w-10 bg-pink-200"></div>
            <span className="text-pink-300 text-lg">♥</span>
            <div className="h-[1px] w-10 bg-pink-200"></div>
          </div>
        </div>

        {/* 💫 Stories */}
        <div className="space-y-32">

          {stories.map((item, index) => (
            <div
              key={index}
              className={`flex flex-col ${
                item.reverse ? "lg:flex-row-reverse" : "lg:flex-row"
              } items-center gap-14`}
            >

              {/* 📸 IMAGE */}
              <div className="w-full lg:w-1/2">
                <div className="rounded-[2.5rem] overflow-hidden shadow-2xl group">
                  
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-[420px] md:h-[520px] object-cover 
                               transform group-hover:scale-105 
                               transition duration-700"
                  />

                </div>
              </div>

              {/* 💎 TEXT CARD */}
              <div className="w-full lg:w-1/2">

                <div
                  className="
                  relative bg-white/50 backdrop-blur-2xl
                  rounded-[2.5rem]
                  p-10 md:p-12
                  border border-white/60
                  shadow-xl
                  text-center lg:text-left
                "
                >

                  {/* subtle glow */}
                  <div className="absolute -top-10 -left-10 w-40 h-40 bg-pink-200/20 blur-3xl rounded-full"></div>

                  <h3 className="text-3xl md:text-4xl font-serif text-[#722F37] mb-5">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed text-[15px] md:text-base">
                    {item.desc}
                  </p>

                  {/* 💖 accent */}
                  <div className="mt-8 flex items-center justify-center lg:justify-start gap-2 text-pink-300">
                    <span>♥</span>
                    <span className="text-xs tracking-widest uppercase">
                      Love Story
                    </span>
                  </div>

                </div>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default PhotoStory;