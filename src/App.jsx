import React, { useEffect } from "react";
import { useInviteStore } from "./store/useInviteStore";

// 🔔 Toastify
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Components
import SplashVideo from "./components/entry/SplashVideo";
import Hero from "./components/sections/Hero";
import PhotoStory from "./components/sections/PhotoStory";
import GridGallery from "./components/sections/GridGallery";
import InvitationCard from "./components/sections/InvitationCard";
import RSVP from "./components/sections/RSVP";
import PatternBag from "./components/ui/PatternBag";

function App() {
  const isOpened = useInviteStore((state) => state.isOpened);

  useEffect(() => {
    if (isOpened) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [isOpened]);

  return (
    <div className="min-h-screen bg-[#FFF5F8] font-sans overflow-x-hidden">

      {/* 🎬 SPLASH SCREEN */}
      {!isOpened ? (
        <SplashVideo />
      ) : (
        <div className="animate-fade-in transition-all duration-700 ease-in-out">

          {/* 🌸 HERO */}
          <Hero />

          {/* 🌿 MAIN CONTENT */}
          <PatternBag>

            <PhotoStory />
            <InvitationCard />
            <GridGallery />

            {/* 💌 RSVP */}
            <div className="py-24 bg-gradient-to-b from-transparent to-[#FFFAF5]">
              <RSVP />
            </div>

          </PatternBag>

          {/* 💍 FOOTER */}
          <footer className="relative py-20 text-center bg-white overflow-hidden">

            {/* 🌸 background pattern */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "url('https://i.pinimg.com/1200x/92/86/53/92865382cc282cda316df4f316da7180.jpg')",
                backgroundSize: "300px",
                backgroundRepeat: "repeat",
              }}
            ></div>

            {/* 💖 footer content */}
            <div className="relative z-10">

              <p className="font-serif text-[#722F37]/80 italic text-xl mb-6">
                We can’t wait to celebrate with you 💖
              </p>

              <div className="flex justify-center items-center gap-4 mb-6">
                <div className="h-[1px] w-10 bg-pink-200"></div>
                <span className="text-pink-300 text-lg">♥</span>
                <div className="h-[1px] w-10 bg-pink-200"></div>
              </div>

              <div className="font-serif text-2xl text-[#722F37] mb-2">
                Se-ri & Yun-su
              </div>

              <div className="text-sm tracking-[0.4em] text-gray-500 uppercase mb-6">
                2026
              </div>

              <p className="text-xs text-gray-400 italic">
                Made with love ✨
              </p>

            </div>
          </footer>

        </div>
      )}

      {/* 🔔 TOAST NOTIFICATIONS */}
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        theme="light"
      />
    </div>
  );
}

export default App;