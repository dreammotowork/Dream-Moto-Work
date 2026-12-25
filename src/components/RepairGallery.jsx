"use client";

import { useState } from "react";

const workshopPhotos = [
  {
    src: "/gallery/ktm-finished.jpeg",
    title: "Completed KTM Duke Restoration",
    desc: "Fully reassembled and serviced KTM Duke ready for delivery on the paddock stand.",
  },
  {
    src: "/gallery/ktm-frame-rebuild.jpeg",
    title: "Full Chassis & Engine Rebuild",
    desc: "Complete KTM trellis frame strip-down for major engine, suspension, and wiring restoration.",
  },
  {
    src: "/gallery/ktm-wiring-strip.jpeg",
    title: "Deep Mechanical & Wiring Overhaul",
    desc: "Precision diagnostics and full harness inspection during a complete bike rebuild.",
  },
  {
    src: "/gallery/scooter-engine.jpeg",
    title: "Scooter Engine & Piston Overhaul",
    desc: "Cylinder, piston, and timing chain rebuild using sealed genuine OEM spare parts.",
  },
  {
    src: "/gallery/r15-coolant.jpeg",
    title: "Radiator & Coolant Flush (R15)",
    desc: "Complete coolant draining and cooling system service to prevent engine overheating.",
  },
  {
    src: "/gallery/r15-service.jpeg",
    title: "Sports Bike Periodic Servicing",
    desc: "Fairing removal and thorough mechanical inspection for performance motorcycles.",
  },
  {
    src: "/gallery/cone-set-grease.jpeg",
    title: "Steering Cone Set Servicing",
    desc: "Fresh high-grade lubrication and fork stem servicing for smooth, wobble-free handling.",
  },
  {
    src: "/gallery/handle-bearing.jpeg",
    title: "Handlebar Bearing & Electricals",
    desc: "Steering ball-bearing alignment and front wiring harness troubleshooting.",
  },
  {
    src: "/gallery/scooter-electrical.jpeg",
    title: "Scooter Body & Electrical Check",
    desc: "Full front-panel diagnostics for battery, relays, and internal wiring issues.",
  },
];

export default function RepairGallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleCard = (index) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="border-t border-gray-800 pt-16 mb-20">
      <h2 className="text-3xl font-bold mb-4 text-center tracking-wider">
        REPAIR &amp; REBUILD <span className="text-red-600">GALLERY</span>
      </h2>
      <p className="text-center text-gray-400 mb-10 max-w-2xl mx-auto">
        Real repairs from our workshop floor — hover or tap any photo to view
        the work details.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {workshopPhotos.map((photo, index) => {
          const isActive = activeIndex === index;

          return (
            <div
              key={index}
              onClick={() => toggleCard(index)}
              className={`group relative aspect-[3/4] w-full rounded-2xl overflow-hidden border bg-black cursor-pointer transition-all duration-300 ease-out hover:scale-x-105 hover:scale-y-[1.03] hover:z-20 hover:border-red-600 hover:shadow-[0_12px_35px_rgba(220,38,38,0.45)] ${
                isActive
                  ? "scale-x-105 scale-y-[1.03] z-20 border-red-600 shadow-[0_12px_35px_rgba(220,38,38,0.45)]"
                  : "border-white/60 z-10"
              }`}
            >
              {/* Full-Fit Image */}
              <img
                src={photo.src}
                alt={photo.title}
                className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${
                  isActive ? "scale-105" : ""
                }`}
              />

              {/* Bottom-Only Light Frosted Description Overlay */}
              <div
                className={`absolute inset-x-0 bottom-0 bg-white/65 backdrop-blur-[3px] border-t border-white/40 p-5 transition-all duration-300 ease-out ${
                  isActive
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-full group-hover:opacity-100 group-hover:translate-y-0"
                }`}
              >
                <div className="w-9 h-1 bg-red-600 mb-2.5 rounded-full"></div>
                <h3 className="text-lg font-extrabold text-black mb-1 leading-snug">
                  {photo.title}
                </h3>
                <p className="text-gray-900 text-xs sm:text-sm font-medium leading-relaxed">
                  {photo.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}