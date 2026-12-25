"use client";

import { useState, useRef } from "react";

const workshopVideos = [
  {
    src: "/videos/video1.mp4",
    title: "Complete Engine & Full Bike Servicing",
    desc: "Full end-to-end servicing covering engine tuning, oil replacement, and a thorough mechanical checkup for smooth, peak performance.",
  },
  {
    src: "/videos/video2.mp4",
    title: "Engine, Accelerator & Smoke Fix",
    desc: "Precision engine tuning, throttle and accelerator calibration, and exhaust smoke troubleshooting for a cleaner, more responsive ride.",
  },
  {
    src: "/videos/video3.mp4",
    title: "Clutch & Gear Plate Replacement",
    desc: "Replacing worn clutch and gear plates strictly with genuine spare parts to restore crisp gear shifts and strong pickup.",
  },
  {
    src: "/videos/video4.mp4",
    title: "Complete Chain & Gear Maintenance",
    desc: "Thorough chain cleaning, tension adjustment, lubrication, and gear sprocket maintenance for effortless power delivery.",
  },
  {
    src: "/videos/video5.mp4",
    title: "Electrical & Wiring Works",
    desc: "Expert diagnostics and repair for bike electricals, wiring harnesses, switches, battery connections, and lighting systems.",
  },
  {
    src: "/videos/video6.mp4",
    title: "Petrol & Engine Servicing",
    desc: "Detailed fuel system, petrol line, and engine servicing to improve fuel efficiency, mileage, and smooth starting.",
  },
  {
    src: "/videos/video7.mp4",
    title: "Post-Internal Service Check",
    desc: "Final inspection and testing after complete internal servicing to ensure smooth engine sound, proper idling, and road readiness.",
  },
  {
    src: "/videos/video8.mp4",
    title: "Foam & High-Pressure Water Wash",
    desc: "Deep snow-foam cleaning paired with high-pressure water rinsing to clear mud, grease, and stubborn grime from every corner.",
  },
  {
    src: "/videos/video9.mp4",
    title: "Premium Body Polishing",
    desc: "Professional exterior detailing and polishing to restore showroom shine and protect your motorcycle's paint finish.",
  },
];

export default function VideoGallery() {
  const [playingIndex, setPlayingIndex] = useState(null);
  const [activeDescIndex, setActiveDescIndex] = useState(null);
  const videoRefs = useRef([]);

  const handlePlay = (e, index) => {
    e.stopPropagation(); // Prevents triggering the card tap

    // Pause any other currently playing video
    if (playingIndex !== null && playingIndex !== index) {
      const prevVideo = videoRefs.current[playingIndex];
      if (prevVideo) prevVideo.pause();
    }

    const currentVideo = videoRefs.current[index];
    if (currentVideo) {
      setActiveDescIndex(null); // Slide description down
      currentVideo.play();
      setPlayingIndex(index);
    }
  };

  const toggleDescription = (index) => {
    if (playingIndex === index) return;
    setActiveDescIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="border-t border-gray-800 pt-16 mb-20">
      <h2 className="text-3xl font-bold mb-4 text-center tracking-wider">
        WORKSHOP <span className="text-red-600">IN ACTION</span>
      </h2>
      <p className="text-center text-gray-400 mb-10 max-w-2xl mx-auto">
        Watch our mechanics at work — hover or tap a card for details, and click
        the play button to watch.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {workshopVideos.map((video, index) => {
          const isPlaying = playingIndex === index;
          const isDescOpen = activeDescIndex === index;

          return (
            <div
              key={index}
              onClick={() => toggleDescription(index)}
              className={`group relative aspect-[3/4] w-full rounded-2xl overflow-hidden border bg-black transition-all duration-300 ease-out hover:scale-x-105 hover:scale-y-[1.03] hover:z-20 hover:border-red-600 hover:shadow-[0_12px_35px_rgba(220,38,38,0.45)] ${
                isPlaying || isDescOpen
                  ? "scale-x-105 scale-y-[1.03] border-red-600 shadow-[0_12px_35px_rgba(220,38,38,0.45)] z-20"
                  : "border-white/60 z-10 cursor-pointer"
              }`}
            >
              {/* Video Element */}
              <video
                ref={(el) => (videoRefs.current[index] = el)}
                src={video.src}
                controls={isPlaying}
                playsInline
                preload="metadata"
                onPause={() => {
                  if (playingIndex === index) setPlayingIndex(null);
                }}
                onEnded={() => {
                  if (playingIndex === index) setPlayingIndex(null);
                }}
                className="w-full h-full object-cover"
              >
                Your browser does not support the video tag.
              </video>

              {/* Center Play Button (Only this triggers playback) */}
              {!isPlaying && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/15 pointer-events-none">
                  <button
                    type="button"
                    onClick={(e) => handlePlay(e, index)}
                    aria-label={`Play ${video.title}`}
                    className="pointer-events-auto w-14 h-14 rounded-full bg-red-600/90 hover:bg-red-600 text-white flex items-center justify-center shadow-[0_0_20px_rgba(220,38,38,0.75)] hover:scale-110 transition-transform duration-300 cursor-pointer"
                  >
                    <svg
                      className="w-6 h-6 ml-1"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </button>
                </div>
              )}

              {/* Bottom-Only Light Frosted Description Overlay */}
              <div
                className={`absolute inset-x-0 bottom-0 z-20 bg-white/65 backdrop-blur-[3px] border-t border-white/40 p-5 transition-all duration-300 ease-out ${
                  isPlaying
                    ? "opacity-0 translate-y-full pointer-events-none"
                    : isDescOpen
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-full group-hover:opacity-100 group-hover:translate-y-0"
                }`}
              >
                <div className="w-9 h-1 bg-red-600 mb-2.5 rounded-full"></div>
                <h3 className="text-lg font-extrabold text-black mb-1 leading-snug">
                  {video.title}
                </h3>
                <p className="text-gray-900 text-xs sm:text-sm font-medium leading-relaxed">
                  {video.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}