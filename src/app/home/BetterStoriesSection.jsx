// BetterStoriesSection.jsx
"use client";
import React, { useState } from "react";
import { Star } from "lucide-react";
import Image from "next/image";
import image3 from "../../../public/image3.webp"; // Ensure the image is in the public folder or adjust the path accordingly

// Example video data (replace thumbnail paths with your actual ones)
const videos = [
  {
    id: 1,
    thumbnail: <Image src={image3} alt="Video 1" layout="responsive" />,
    quote:
      "“I know that 100% I'm coming back to Better because I've always had such a great experience.”",
    name: "paul — Better Mortgage customer",
  },
  {
    id: 2,
    thumbnail: "/video2.webp",
    quote:
      "“Better made the process so simple and stress-free. I couldn’t believe how fast everything went.”",
    name: "David — Better Mortgage customer",
  },
  {
    id: 3,
    thumbnail: "/video3.webp",
    quote:
      "“It felt transparent and honest from start to finish. I finally felt in control of my mortgage.”",
    name: "Alicia — Better Mortgage customer",
  },
];

const BetterStoriesSection = () => {
  const [activeVideo, setActiveVideo] = useState(videos[0]);

  return (
    <section className="flex flex-col h-screen w-full md:flex-row items-center justify-between px-6 md:px-20 py-20 bg-[#FFFDF9]">
      {/* Left Side - Video/Testimonial */}
      <div className="relative w-full md:w-1/2 flex flex-col items-center">
        <div className="relative w-[280px] sm:w-[320px] md:w-[360px] rounded-2xl overflow-hidden shadow-xl transition-all duration-500">
          <iframe
            src="https://www.youtube.com/embed/pKy7cNtaJ0c?start=5"
            title="Customer testimonial"
            className="w-full h-auto aspect-video rounded-lg"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />

          {/* Play button overlay */}
          <button className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white/80 hover:bg-white text-black rounded-full p-4 md:p-6 shadow-md transition">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 md:h-8 md:w-8"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </button>

          {/* Caption */}
          <div className="absolute bottom-4 left-4 right-4 text-white text-sm md:text-base drop-shadow-lg">
            <p className="italic mb-1">{activeVideo.quote}</p>
            <p className="text-xs md:text-sm opacity-90">{activeVideo.name}</p>
          </div>
        </div>

        {/* Video Switch Buttons */}
        <div className="flex gap-3 mt-6">
          {videos.map((video) => (
            <button
              key={video.id}
              onClick={() => setActiveVideo(video)}
              className={`w-3 h-3 rounded-full transition-all ${activeVideo.id === video.id
                  ? "bg-[#004733] scale-110"
                  : "bg-gray-400 hover:bg-gray-500"
                }`}
            ></button>
          ))}
        </div>
      </div>

      {/* Right Side - Text Content */}
      <div className="w-full md:w-1/2 mt-12 md:mt-0 md:pl-16 text-center md:text-left">
        <h2 className="text-4xl md:text-6xl font-semibold text-gray-900 mb-8 leading-tight">
          Find out why <br /> we’re better.
        </h2>

        <a
          href="#"
          className="inline-block bg-[#004733] hover:bg-[#026238] text-white font-semibold px-8 py-4 rounded-full transition mb-6"
        >
          See all our stories
        </a>

        {/* Trustpilot rating */}
        <div className="flex items-center justify-center md:justify-start gap-2 text-gray-800 text-sm">
          <Star className="text-green-600 fill-green-600 w-4 h-4" />
          <span className="font-semibold">Trustpilot</span>
          <span>Excellent</span>
          <span className="font-semibold">4.4 out of 5</span>
        </div>
      </div>
    </section>
  );
};

export default BetterStoriesSection;
