import Link from "next/link";
import RepairGallery from "@/components/RepairGallery";
import VideoGallery from "@/components/VideoGallery";

export default function About() {
  const phoneNumber = "+919108222006"; // Switch to  before final handover
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    "Hi Syeed, I would like to book a motorcycle service at DREAM MOTO WORK.\n\nName: \nBike Model: \nServices Required: \nPickup & Drop Location: "
  )}`;

  const highlights = [
    { value: "100%", label: "Genuine Spare Parts" },
    { value: "20km Free", label: "Pickup & Drop (Bangalore)" },
    { value: "23-Point", label: "Mechanical Checklist" },
    { value: "11 AM – 11 PM", label: "Mon – Sat (Sun Optional)" },
  ];

  const processSteps = [
    {
      step: "01",
      title: "Book on WhatsApp or Call",
      desc: "Share your bike model, service needs, and location directly with our team.",
    },
    {
      step: "02",
      title: "Free Doorstep Pickup",
      desc: "We pick up your bike safely from your doorstep within a 20km radius of Bangalore.",
    },
    {
      step: "03",
      title: "Expert Service & Genuine Parts",
      desc: "Our mechanics perform full diagnostics, oil changes, repairs, or extra fittings.",
    },
    {
      step: "04",
      title: "Wash, Polish & Safe Drop",
      desc: "After a thorough foam wash and quality check, we deliver your bike back to you.",
    },
  ];

  const workshopVideos = [
    {
      src: "/videos/video2.mp4",
      title: "Complete Engine & Full Bike Servicing",
      desc: "Full end-to-end servicing covering engine tuning, gear plate inspection, and fresh oil replacement for smooth, peak performance.",
    },
    {
      src: "/videos/video3.mp4",
      title: "Chain & Gear System Maintenance",
      desc: "Precision chain adjustment, sprocket cleaning, and gear mechanism work by our experienced mechanics for effortless shifting.",
    },
    {
      src: "/videos/video5.mp4",
      title: "Genuine Spare Parts Replacement",
      desc: "Replacing worn or damaged components strictly with authentic, genuine-quality spare parts to protect your bike's safety and engine life.",
    },
    {
      src: "/videos/video6.mp4",
      title: "Deep Foam Wash & Detailing",
      desc: "Rich snow-foam washing that gently lifts stubborn road grime, grease, and dust while keeping your bike's paint finish spotless.",
    },
    {
      src: "/videos/video4.mp4",
      title: "High-Pressure Water Wash",
      desc: "Thorough high-pressure rinsing to clear mud and buildup from underbodies, alloys, suspension, and hard-to-reach corners.",
    },
    {
      src: "/videos/video1.mp4",
      title: "Premium Engine Oil Change",
      desc: "Draining old oil and refilling with top-grade, best-quality engine oil to reduce engine friction, prevent overheating, and boost mileage.",
    },
  ];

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

  return (
    <div className="bg-transparent text-white min-h-screen pb-20">
      {/* Page Header */}
      <section className="pt-12 pb-12 text-center px-4 border-b border-gray-800">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-wider">
          ABOUT <span className="text-red-600">US</span>
        </h1>
        <div className="w-24 h-1 bg-red-600 mx-auto mb-5"></div>
        <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
          Honest diagnostics, skilled mechanics, and complete two-wheeler care at{" "}
          <strong className="text-white">DREAM MOTO WORK</strong>, H. Siddaiah Road, Bangalore.
        </p>
      </section>

      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* 1. Quick Highlights Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {highlights.map((item, idx) => (
            <div
              key={idx}
              className="card-hover bg-gray-900/90 backdrop-blur-sm p-6 rounded-xl border border-white/60 hover:border-red-600 text-center"
            >
              <p className="text-2xl sm:text-3xl font-extrabold text-red-500 mb-1">
                {item.value}
              </p>
              <p className="text-xs sm:text-sm text-gray-300 font-medium">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* 2. Background & Facilities Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
                <span className="text-red-600">01.</span> Our Background
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                DREAM MOTO WORK is a dedicated motorcycle garage in Bangalore
                committed to delivering top-tier maintenance, repairs, and
                custom extra fittings. With hands-on expertise across daily
                commuters, cruisers, and superbikes, every bike receives
                thorough attention using the right tools and genuine parts.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
                <span className="text-red-600">02.</span> Experienced Mechanics
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                Our team consists of skilled technicians who live and breathe
                motorcycles. From full engine overhauls and clutch work to
                electrical troubleshooting and foam detailing, we get you back
                on the road safely and swiftly.
              </p>
            </div>
          </div>

          {/* Facility Highlight Box */}
          <div className="card-hover bg-gray-900/90 backdrop-blur-sm p-8 rounded-xl border border-white hover:border-red-600">
            <h3 className="text-2xl font-bold mb-6 text-white text-center border-b border-gray-700 pb-4">
              Garage Facilities
            </h3>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-center gap-3">
                <span className="text-red-500 text-xl">✓</span> Advanced Engine
                Diagnostics &amp; Overhauls
              </li>
              <li className="flex items-center gap-3">
                <span className="text-red-500 text-xl">✓</span> High-Pressure
                Foam Wash &amp; Detailing Bay
              </li>
              <li className="flex items-center gap-3">
                <span className="text-red-500 text-xl">✓</span> Genuine Spare
                Parts &amp; Premium Engine Oils
              </li>
              <li className="flex items-center gap-3">
                <span className="text-red-500 text-xl">✓</span> Crash Guards,
                Fog Lights &amp; Extra Fittings
              </li>
              <li className="flex items-center gap-3">
                <span className="text-red-500 text-xl">✓</span> Free Pickup
                &amp; Drop Within 20km Radius
              </li>
            </ul>
          </div>
        </div>

        {/* 3. How Our Service Works (4-Step Process) */}
        <div className="border-t border-gray-800 pt-16 mb-20">
          <div className="text-center mb-12">
            <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-2">
              SIMPLE &amp; TRANSPARENT PROCESS
            </p>
            <h2 className="text-3xl font-bold tracking-wider">
              HOW WE <span className="text-red-600">SERVICE YOUR BIKE</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((item) => (
              <div
                key={item.step}
                className="card-hover bg-gray-900/90 backdrop-blur-sm p-6 rounded-xl border border-white hover:border-red-600 group"
              >
                <span className="text-3xl font-extrabold text-red-600/80 group-hover:text-red-500 transition">
                  {item.step}
                </span>
                <h3 className="text-lg font-bold text-white mt-3 mb-2 group-hover:text-red-500 transition">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Workshop Video Gallery Section */}
        <VideoGallery />

        {/* 4.5 Workshop Photo Gallery Section */}
        <RepairGallery />

        {/* 5. Bottom CTA Banner */}
        <div className="card-hover bg-gradient-to-r from-gray-900 via-black to-gray-900 border-2 border-red-600 rounded-2xl p-8 sm:p-12 text-center shadow-[0_0_25px_rgba(220,38,38,0.2)]">
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">
            Ready to Give Your Bike the{" "}
            <span className="text-red-600">Care It Deserves?</span>
          </h2>
          <p className="text-gray-300 max-w-xl mx-auto mb-8 text-sm sm:text-base">
            Book your next service on WhatsApp or visit our workshop on H.
            Siddaiah Road, Bangalore. Free pickup &amp; drop within 20km!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hover bg-red-600 text-white px-7 py-3.5 rounded-lg font-bold text-base hover:bg-red-700 shadow-[0_0_20px_rgba(220,38,38,0.4)]"
            >
              Book Service on WhatsApp →
            </a>
            <Link
              href="/contact"
              className="btn-hover bg-black border border-white text-white px-7 py-3.5 rounded-lg font-bold text-base hover:border-red-600 hover:text-red-500"
            >
              Visit Our Workshop
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}