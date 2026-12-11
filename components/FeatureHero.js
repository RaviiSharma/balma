"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { FaInstagram } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const profiles = [
  {
    src: "/feature-profile-7.png",
    name: "krrish",
    handle: "itzz_krrish_5522",
    bio: "DHANBAD📍",
  },
  {
    src: "/feature-profile-8.png",
    name: "Rahul Gupta",
    handle: "rahul_kr_6098",
    bio: "My life🥰 my rule attitude simple person 🥰😊💙.",
  },
  {
    src: "/feature-profile-9.png",
    name: "प्रिंस वर्मा",
    handle: "prince_verma_578",
    bio: "⁣𓆩L꙰O꙰V꙰E꙰ TÔ DÈVÎL RÍDÉ❤️🏍️",
  },

  {
    src: "/feature-profile-10.png",
    name: "Ishant Gupta",
    handle: "ishantkrgupta",
    bio: "💪My dream indian army 💪.",
  },
  {
    src: "/feature-profile-5.png",
    name: "Dhananjay Gupta",
    handle: "dhananjay4.4",
    bio: "Fitness enthusiast 💪 | Transforming my body, mind, and spirit | journey to a healthier life | Sharing workouts, tips, and motivation!",
  },
  {
    src: "/feature-profile-6.png",
    name: "Rohit Sriwastava",
    handle: "rohit__sriwastava",
    bio: "warning.",
  },
];

export default function FeatureHero() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = profiles.length;
  const next = () => setCurrent((i) => (i + 1) % total);
  const prev = () => setCurrent((i) => (i - 1 + total) % total);

  //Autoplay every 5 seconds,paused while the mouse is over the card

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [paused, current]);

  const profile = profiles[current];

  return (
    <section className="mx-auto w-[90%] max-w-5xl py-10">
      <div
        className="grid overflow-hidden rounded-3xl bg-dark text-white md:grid-cols-[1fr_1.4fr]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Photo  slider */}
        <div className="relative min-h-80 md:min-h-96">
          {profiles.map((p, i) => (
            <Image
              key={p.src}
              src={p.src}
              alt={p.name}
              fill
              priority={i === 0}
              className={`object-cover transition-opacity duration-500 ${i === current ? "opacity-100" : "opacity-0"}`}
            />
          ))}

          {/**Caption */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5">
            <div key={current} className="animate-fade-in">
              <p className="text-sm font-semibold">{profile.name}</p>
              <p className="text-[10px] text-white/70">@{profile.handle}</p>
            </div>
          </div>
          {/**Arrows */}
          <button
            onClick={prev}
            aria-label="Perious Profile"
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full p-2 bg-black/40 hover:bg-black/70"
          >
            <FiChevronLeft size={16} />
          </button>
          <button
            onClick={next}
            aria-label="Next Profile"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2 hover:bg-black/70"
          >
            <FiChevronRight size={16} />
          </button>
        </div>

        {/* Text */}
        <div className="flex flex-col justify-center gap-4 p-6 md:p-10">
          <h1 className="text-2xl font-semibold leading-snug md:text-3xl">
            Freedom Pass – With features like no other
          </h1>
          <p className="text-xs leading-relaxed text-white/80">
            Freedom Pass made it effortless to meet genuine guys who actually
            share my ambitions and values. From verified profiles to effortless
            chats, it's the best community I've joined.
          </p>

          <hr className="border-white/10" />

          <div key={current} className="animate-fade-in space-y-3">
            <a
              href={`https://instagram.com/${profile.handle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3"
            >
              <FaInstagram size={16} />
              <span className="text-xs font-semibold">@{profile.handle}</span>
            </a>
            <p className="text-[11px] leading-relaxed text-white/60">
              {profile.bio}
            </p>
          </div>

          {/**dots */}
          <div className="flex gap-2 pt-2">
            {profiles.map((p, i) => {
              <button
                key={p.src}
                onClick={() => setCurrent(i)}
                aria-label={`Show profile ${i + 1}`}
                className={`h-2 rounded-full transition-all ${i === current ? "w-6 bg-brand" : "w-2 bg-white/30"}`}
              />;
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
