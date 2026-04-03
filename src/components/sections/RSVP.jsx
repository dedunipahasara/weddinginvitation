import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { toast } from "react-toastify";

const RSVP = () => {
  const form = useRef();
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    toast.info("Sending RSVP... ⏳");

    emailjs
      .sendForm(
        "service_cvxz2bo",
        "template_qdatzxa",
        form.current,
        "fU0OXxRknIIaXZ5QS"
      )
      .then(
        () => {
          toast.success("RSVP sent successfully 💖");
          setLoading(false);
          form.current.reset();
        },
        (error) => {
          console.log(error.text);
          toast.error("Failed to send RSVP ❌");
          setLoading(false);
        }
      );
  };

  const floralPatternUrl =
    "https://i.pinimg.com/736x/37/01/90/3701903fe13662664ba2578e0722d4cc.jpg";

  return (
    <section className="relative py-28 px-6 bg-[#FFF5F8] overflow-hidden">

      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url(${floralPatternUrl})`,
          backgroundSize: "400px",
          backgroundRepeat: "repeat",
        }}
      ></div>

      <div className="relative z-10 max-w-xl mx-auto">

        <div className="bg-white/40 backdrop-blur-2xl rounded-[2.5rem] p-10 md:p-14 border border-white/50 shadow-xl text-center">

          <h2 className="text-3xl md:text-4xl font-serif text-[#722F37] mb-3 italic">
            Are You Joining Us?
          </h2>

          <p className="text-sm text-pink-400 tracking-widest mb-10 uppercase">
            Kindly respond by July 01, 2026
          </p>

          <form ref={form} onSubmit={sendEmail} className="space-y-6">

            <input
              type="text"
              name="from_name"
              placeholder="Your Full Name"
              className="w-full px-5 py-3 rounded-xl bg-white/70 border border-pink-200"
              required
            />

            <input
              type="email"
              name="from_email"
              placeholder="Your Email"
              className="w-full px-5 py-3 rounded-xl bg-white/70 border border-pink-200"
              required
            />

            <select
              name="guests"
              className="w-full px-5 py-3 rounded-xl bg-white/70 border border-pink-200"
              required
            >
              <option value="">Number of Guests</option>
              <option>1 Guest</option>
              <option>2 Guests</option>
              <option>Family (3+)</option>
            </select>

            <textarea
              name="message"
              placeholder="Any wishes or notes?"
              className="w-full px-5 py-3 h-28 rounded-xl bg-white/70 border border-pink-200"
            ></textarea>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 text-white font-semibold"
            >
              {loading ? "Sending..." : "Confirm Attendance 💌"}
            </button>

          </form>

        </div>
      </div>
    </section>
  );
};

export default RSVP;