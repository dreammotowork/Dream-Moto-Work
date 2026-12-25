export default function Services() {
  const phoneNumber = "+919108222006"; // replace Client's WhatsApp number
  const createWhatsAppLink = (item) => {
    const msg = encodeURIComponent(
      `Hi, I want to enquire about *${item}* at DREAM MOTO WORK.\n\nName: \nBike Model: \nPickup & drop Location: `,
    );
    return `https://wa.me/${phoneNumber}?text=${msg}`;
  };

  const ccPackages = [
    {
      cc: "0 to 150 CC",
      price: "₹999",
      image: "/Bikes/scooty.jpg",
      subtitle: "Scooters & Daily Commuters",
      highlights: [
        "Engine Oil Change",
        "Air & Oil Filter Cleaning",
        "Spark Plug & Carburetor",
        "Brakes, Tyres & Electrical Check",
        "Full 23-Point Checklist Included",
      ],
    },
    {
      cc: "150 to 250 CC",
      price: "₹1,199",
      image: "/Bikes/rs.webp",
      subtitle: "Sports Commuters & Street Bikes",
      highlights: [
        "Engine Oil Change",
        "Air & Oil Filter Cleaning",
        "Chain Sprocket & Clutch Check",
        "Front Fork & Suspension Check",
        "Full 23-Point Checklist Included",
      ],
    },
    {
      cc: "250 to 350 CC",
      price: "₹1,999",
      image: "/Bikes/bullet_re.webp",
      subtitle: "Cruisers & Mid-Size Motorcycles",
      popular: true,
      highlights: [
        "Engine Oil Change",
        "Air & Oil Filter Cleaning",
        "Brake Fluid & Hose Inspection",
        "Chassis Tightening & Lubrication",
        "Full 23-Point Checklist Included",
      ],
    },
    {
      cc: "350 CC & Above",
      price: "₹2,499",
      image: "/Bikes/ninja.jpg",
      subtitle: "Superbikes & Twin-Cylinder Bikes",
      highlights: [
        "Premium Engine Oil Change",
        "Complete Filter & Fuel System",
        "Exhaust & Chassis Bolt Tightening",
        "Full Electrical & Suspension Care",
        "Full 23-Point Checklist Included",
      ],
    },
  ];

  const extraFittings = [
    {
      image: "/fittings/crash-guard.jpeg",
      name: "Crash Guard & Leg Guard",
      desc: "Heavy-duty engine and leg protection for all bike models.",
    },
    {
      image: "/fittings/body.jpeg",
      name: "Body Guard & Frame Sliders",
      desc: "Protect your tank, fairing, and body panels from falls.",
    },
    {
      image: "/fittings/fog_light.jpg",
      name: "Fog Lights & LED Headlamps",
      desc: "High-visibility auxiliary lights and clean wiring installation.",
    },
    {
      image: "/fittings/mobile-holder.jpg",
      name: "Mobile Holder & USB Charger",
      desc: "Vibration-dampened mounts with waterproof charging.",
    },
    {
      image: "/fittings/saddle-stays.jpg",
      name: "Saddle Stays & Top Box Mounts",
      desc: "Touring racks, pannier mounts, and backrest installations.",
    },
    {
      image: "/fittings/seat-cover.webp",
      name: "Custom Seat Covers & Cushions",
      desc: "Comfort touring seats, tank pads, and handlebar grips.",
    },
  ];

  const categories = [
    {
      title: "Engine Care & Maintenance",
      items: [
        "Engine Oil Replacement",
        "Cleaning Oil Filter",
        "Cleaning Engine Oil Strainer",
        "Tighten Spark Plug",
      ],
    },
    {
      title: "Fuel System Inspection",
      items: ["Cleaning Carburetor", "Cleaning Fuel Hose"],
    },
    {
      title: "Transmission & Chain",
      items: [
        "Gear Oil Replacement",
        "Cleaning Chain Sprockets",
        "Cleaning Drive V Belt",
        "Cleaning Clutch Shoe",
      ],
    },
    {
      title: "Brake Inspection",
      items: [
        "Cleaning Brakes",
        "Cleaning Brake Hose",
        "Cleaning Brake Fluid Check",
      ],
    },
    {
      title: "Electrical & Suspension",
      items: [
        "Cleaning Electrical Work",
        "Cleaning Front Fork",
        "Cleaning Rear Suspension",
      ],
    },
    {
      title: "General Maintenance",
      items: [
        "Change Air Filter",
        "Cleaning Throttle Cable Play",
        "Cleaning Tyres",
        "Cleaning Chassis Bolt & Nuts",
        "Cleaning Exhaust Pipe Nut & Bolts",
        "Tightening & Cleaning",
      ],
    },
  ];

  return (
    <div className="bg-transparent text-white min-h-screen pb-20">
      {/* Page Header */}
      <section className="pt-12 pb-12 text-center px-4 border-b border-gray-800">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-wider">
          SERVICES &amp; <span className="text-red-600">PACKAGES</span>
        </h1>
        <div className="w-24 h-1 bg-red-600 mx-auto mb-6"></div>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
          Choose your motorcycle&apos;s engine capacity for complete servicing,
          or explore our extra fittings and wash packages.
        </p>
      </section>

      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* 1. CC-Wise Service Packages */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-3 text-center tracking-wider">
            SERVICE PACKAGES BY <span className="text-red-600">ENGINE CC</span>
          </h2>
          <p className="text-center text-gray-400 text-sm mb-10">
            All packages include our complete 23-point inspection, cleaning, and
            lubrication checklist.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ccPackages.map((pkg, idx) => (
              <div
                key={idx}
                className={`card-hover relative flex flex-col justify-between rounded-2xl bg-gray-900/90 backdrop-blur-sm overflow-hidden ${
                  pkg.popular
                    ? "border-2 border-red-600 shadow-[0_0_25px_rgba(220,38,38,0.25)]"
                    : "border border-white hover:border-red-600"
                }`}
              >
                {pkg.popular && (
                  <span className="absolute top-3 right-3 z-10 bg-red-600 text-white text-[10px] font-extrabold px-3 py-1 rounded-full tracking-wider uppercase">
                    POPULAR
                  </span>
                )}

                <div>
                  <div className="bg-white h-44 w-full flex items-center justify-center p-4">
                    <img
                      src={pkg.image}
                      alt={pkg.cc}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>

                  <div className="p-6">
                    <h3 className="text-2xl font-extrabold text-white">
                      {pkg.cc}
                    </h3>
                    <p className="text-xs text-gray-400 mb-3">{pkg.subtitle}</p>
                    <p className="text-3xl font-extrabold text-red-500 mb-5">
                      {pkg.price}
                    </p>

                    <ul className="space-y-2 text-sm text-gray-300 mb-6">
                      {pkg.highlights.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-red-500 font-bold">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <a
                    href={createWhatsAppLink(
                      `${pkg.cc} Service Package (${pkg.price})`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn-hover block w-full text-center py-3 rounded-lg font-bold text-sm ${
                      pkg.popular
                        ? "bg-red-600 text-white hover:bg-red-700"
                        : "bg-black border border-white text-white hover:bg-red-600 hover:border-red-600"
                    }`}
                  >
                    Book on WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Extra Fittings & Accessories Section (With Product Images) */}
        <div
          id="extra-fittings"
          className="mb-20 border-t border-gray-800 pt-16 scroll-mt-24"
        >
          <div className="text-center mb-10">
            <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-2">
              CUSTOMIZATION &amp; PROTECTION
            </p>
            <h2 className="text-3xl font-bold tracking-wider mb-3">
              EXTRA FITTINGS &amp;{" "}
              <span className="text-red-600">ACCESSORIES</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-sm">
              All types of bike extra fittings and protective accessories are
              available and professionally installed at our workshop.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {extraFittings.map((item, idx) => (
              <div
                key={idx}
                className="card-hover flex flex-col justify-between bg-gray-900/90 backdrop-blur-sm rounded-xl border border-white hover:border-red-600 overflow-hidden group"
              >
                <div>
                  <div className="bg-white h-48 w-full flex items-center justify-center p-4 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-red-500 transition duration-300">
                      {item.name}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <a
                    href={createWhatsAppLink(item.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-hover block w-full text-center py-2.5 rounded-lg bg-black border border-white text-white hover:bg-red-600 hover:border-red-600 font-bold text-xs uppercase tracking-wider"
                  >
                    Enquire on WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <a
              href={createWhatsAppLink("Extra Fittings / Accessories")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hover inline-block bg-red-600 text-white px-8 py-3.5 rounded-xl font-bold text-base hover:bg-red-700 shadow-[0_0_20px_rgba(220,38,38,0.35)]"
            >
              Enquire for Other Custom Fittings →
            </a>
          </div>
        </div>

        {/* 3. Featured Packages (Complete + Standalone Wash) */}
        <div className="grid md:grid-cols-2 gap-8 mb-16 border-t border-gray-800 pt-16">
          <div className="card-hover bg-gray-900/90 backdrop-blur-sm p-8 rounded-xl border-2 border-red-600 shadow-[0_0_20px_rgba(220,38,38,0.15)] relative overflow-hidden group">
            <div className="absolute top-0 right-0 bg-red-600 text-white text-xs font-bold px-4 py-1 rounded-bl-lg tracking-wider">
              MOST POPULAR
            </div>
            <h2 className="text-3xl font-bold mb-4 text-white">
              The Complete Package
            </h2>
            <p className="text-gray-300 mb-6 text-lg">
              Our most comprehensive offering. Includes a full bumper-to-bumper
              mechanical checklist to ensure peak performance.
            </p>
            <div className="bg-black p-4 rounded-lg border border-gray-800 flex items-center gap-4">
              <span className="text-red-500 text-3xl">✨</span>
              <p className="font-bold text-white tracking-wide">
                Includes Complete Washing &amp; Polishing
              </p>
            </div>
          </div>

          <div className="card-hover bg-gray-900/90 backdrop-blur-sm p-8 rounded-xl border border-white hover:border-red-600 group">
            <h2 className="text-3xl font-bold mb-4 text-white group-hover:text-red-500 transition duration-300">
              Standalone Wash &amp; Polish
            </h2>
            <p className="text-gray-300 mb-6 text-lg">
              Don&apos;t need a full service? Bring your bike in for a
              professional exterior deep clean and detailing session.
            </p>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-center gap-2">
                <span className="text-red-500">✓</span> High-Pressure Wash
              </li>
              <li className="flex items-center gap-2">
                <span className="text-red-500">✓</span> Degreasing &amp; Chain
                Cleaning
              </li>
              <li className="flex items-center gap-2">
                <span className="text-red-500">✓</span> Premium Body Polishing
              </li>
            </ul>
          </div>
        </div>

        {/* 4. Full 23-Point Maintenance Checklist */}
        <h2 className="text-3xl font-bold mb-10 text-center tracking-wider">
          23-POINT MAINTENANCE <span className="text-red-600">CHECKLIST</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <div
              key={index}
              className="card-hover bg-gray-900/90 backdrop-blur-sm p-6 rounded-xl border border-white hover:border-red-600 group"
            >
              <h3 className="text-xl font-bold text-white mb-4 border-b border-gray-800 pb-3 group-hover:text-red-500 transition duration-300">
                {category.title}
              </h3>
              <ul className="space-y-3">
                {category.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-300">
                    <span className="text-red-500 font-bold mt-0.5">✓</span>
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
