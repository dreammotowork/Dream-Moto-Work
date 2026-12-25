import Link from "next/link";
import HeroSlideshow from "@/components/HeroSlideshow";

export default function Home() {
  const phoneNumber = "+919108222006";

  const generalWhatsAppUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    "Hi Syeed, I would like to book a motorcycle service at DREAM MOTO WORK.\n\nName: \nBike Model: \nServices Required: \nPickup & Drop Location: ",
  )}`;

  const createWhatsAppLink = (serviceName) => {
    const msg = encodeURIComponent(
      `Hi Syeed, I want to book *${serviceName}* at DREAM MOTO WORK.\n\nName: \nBike Model: \nPickup & Drop Location: `,
    );
    return `https://wa.me/${phoneNumber}?text=${msg}`;
  };

  const bikeBrands = [
    { name: "Royal Enfield", logo: "/brands/Royal_Enfield.svg" },
    { name: "Yamaha", logo: "/brands/Yamaha.svg" },
    { name: "Honda", logo: "/brands/Honda.svg" },
    { name: "Bajaj", logo: "/brands/Bajaj.svg" },
    { name: "TVS", logo: "/brands/TVS.svg" },
    { name: "KTM", logo: "/brands/KTM.svg" },
    { name: "Suzuki", logo: "/brands/Suzuki_Motor.svg" },
    { name: "Hero", logo: "/brands/Hero.svg" },
    { name: "Aprilia", logo: "/brands/Aprilia.svg" },
    { name: "Vespa", logo: "/brands/Vespa.svg" },
    { name: "Hyosung", logo: "/brands/Hyosung.png" },
    { name: "Kawasaki", logo: "/brands/Kawasaki.svg" },
    { name: "Benelli", logo: "/brands/Benelli_logo.svg" },
    { name: "Harley Davidson", logo: "/brands/harley.svg" },
    { name: "BMW", logo: "/brands/bmw.svg" },
    { name: "Triumph", logo: "/brands/triumph-1.svg" },
    { name: "Ninja", logo: "/brands/ninja.svg" },
    { name: "Hayabusa", logo: "/brands/hayabusa.png" },
    { name: "Yezdi", logo: "/brands/Yezdi.png" },
    { name: "Ducati", logo: "/brands/Ducati.svg" },
    { name: "Mahindra", logo: "/brands/Mahindra.png" },
  ];

  const pricingPackages = [
    {
      icon: "🔧",
      title: "Bike General Service",
      subtitle: "Air filter, brakes, chain, spark plug",
      price: "₹799",
      popular: false,
      points: [
        "Air filter cleaning",
        "Brakes service",
        "Chain & clutch",
        "Spark plug cleaning",
      ],
    },
    {
      icon: "⚡",
      title: "General Service + Engine Oil",
      subtitle: "Full service incl. engine oil change",
      price: "₹1,349",
      popular: true,
      points: [
        "Engine oil change",
        "Air filter cleaning",
        "Brakes service",
        "Chain & spark plug",
      ],
    },
    {
      icon: "🛡️",
      title: "Bike Repair",
      subtitle: "Brake, clutch, electrical, suspension",
      price: "₹450",
      popular: false,
      points: [
        "Diagnosis",
        "On-the-spot repair",
        "Parts at additional charge",
        "90-day warranty",
      ],
    },
    {
      icon: "🛞",
      title: "Bike Puncture",
      subtitle: "Tubeless, tube, tyre",
      price: "₹600",
      popular: false,
      points: [
        "One tyre puncture",
        "₹100 extra for additional tyres",
        "Doorstep service",
      ],
    },
  ];

  const bangaloreLocations = [
    "Basavanagudi",
    "Indira Nagar",
    "Jayanagar",
    "Koramangala",
    "Vijayanagar",
    "Malleshwaram",
    "Rajaji Nagar",
    "Halasur",
    "Kudlu",
    "Hoodi",
    "Frazer Town",
    "Sadashivanagar",
    "JR Layout",
    "HSR Layout",
    "Bellendur",
    "Cooke Town",
    "Benson Town",
    "Byatarayanapura",
    "Basaveshnagara",
    "Jayamahal",
    "Richmond Town",
    "Ulsoor",
    "RMV Extension Stage 2",
    "Sarjapur",
    "Domlur",
    "Seshadripuram",
    "Shivajinagar",
    "Vasanth Nagar",
    "Shanthala Nagar",
    "CV Raman Nagar",
    "Krishnarajapuram",
    "Mahadevapura",
    "Marathahalli",
    "Varthur",
    "Banaswadi",
    "Horamavu",
    "Kalyan Nagar",
    "Kammanahalli",
    "Lingarajapuram",
    "Begur",
    "Ramamurthy Nagar",
    "Hebbal",
    "Jalahalli",
    "Mathikere",
    "Peenya",
    "R.T. Nagar",
    "Vidyaranyapura",
    "Yelahanka",
    "Yeshwanthpur",
    "Bommasandra",
    "Banashankari",
    "J.P. Nagar",
    "Girinagar",
    "Kengeri",
    "Nagarbhavi",
    "Mahalakshmi Layout",
    "Whitefield",
    "Dodda Bidarakallu",
    "Padarayanapura",
    "Neelasandra",
    "Kempapura Agrahara",
  ];

  const features = [
    {
      icon: "🚚",
      title: "Pickup & Drop Service",
      desc: "Free pickup and drop available within a 20km radius of Bangalore. Beyond 20km, nominal fees apply.",
    },
    {
      icon: "⚡",
      title: "Fast & Reliable",
      desc: "Quick turnaround times with thorough 23-point mechanical checks so you're back on the road without delay.",
    },
    {
      icon: "🧾",
      title: "Transparent Pricing",
      desc: "No hidden charges. Clear estimates shared on WhatsApp before we begin any major repair work.",
    },
    {
      icon: "✨",
      title: "Complete Wash & Polish",
      desc: "Full foam wash, degreasing, and body polishing included in our Complete Service Package—or available separately.",
    },
    {
      icon: "🛠️",
      title: "Expert Mechanics",
      desc: "Trained technicians experienced across all major Indian and international two-wheeler brands.",
    },
    {
      icon: "🛡️",
      title: "Genuine Spare Parts",
      desc: "We use high-grade engine oils and authentic spare parts to protect your engine life and mileage.",
    },
    {
      icon: "⚙️",
      title: "Extra Fittings & Accessories",
      desc: "Crash guards, frame sliders, fog lights, mobile holders, saddle stays, and custom seat covers supplied and professionally fitted.",
    },
    {
      icon: "✅",
      title: "Service Warranty",
      desc: "Ride with complete peace of mind—we back our workmanship and repairs with reliable service warranty support.",
    },
    {
      icon: "⭐",
      title: "4.9/5 Customer Rated",
      desc: "Trusted and top-rated by Bangalore riders for honest pricing, clean finishing, and dependable doorstep pickup & drop.",
      rating: "★★★★★",
    },
  ];

  return (
    <div className="bg-transparent text-white min-h-screen">
      {/* 1. Split Hero Section */}
      <section className="container mx-auto px-4 pt-6 pb-16 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column: Text & CTAs */}
          <div>
            <span className="inline-block bg-red-600/20 text-red-400 border border-red-600/40 text-xs font-bold px-4 py-1.5 rounded-full mb-5 tracking-wide">
              ● Free Pickup &amp; Drop Within 20km Radius of Bangalore
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-5">
              We Service &amp; Repair Your Bike —{" "}
              <span className="text-red-600">With Care &amp; Precision.</span>
            </h1>

            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              Expert motorcycle repair, engine overhauls, electrical work, extra
              fittings, and complete wash &amp; polish at{" "}
              <strong className="text-white">DREAM MOTO WORK</strong>.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mb-10">
              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hover bg-red-600 text-white px-7 py-3.5 rounded-lg font-bold text-base hover:bg-red-700 shadow-[0_0_20px_rgba(220,38,38,0.4)]"
              >
                Book Service Now →
              </a>
              <Link
                href="/services"
                className="btn-hover bg-transparent border border-white text-white px-7 py-3.5 rounded-lg font-bold text-base hover:border-red-600 hover:text-red-500"
              >
                Services &amp; Packages
              </Link>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-800">
              <div>
                <p className="text-2xl font-extrabold text-white">23-Point</p>
                <p className="text-xs text-gray-400">Service Checklist</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-white">20km Free</p>
                <p className="text-xs text-gray-400">Pickup &amp; Drop</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-white">All Brands</p>
                <p className="text-xs text-gray-400">Bikes &amp; Scooters</p>
              </div>
            </div>
          </div>

          {/* Right Column: Workshop Slideshow */}
          <HeroSlideshow />
        </div>
      </section>

      {/* 2. Trust Bar */}
      <section className="border-y border-gray-800 bg-gray-950/80 py-4">
        <div className="container mx-auto px-4 flex flex-wrap justify-center gap-6 md:gap-10 text-sm text-gray-300 font-medium">
          <span>🛡️ Genuine Spare Parts</span>
          <span>🔧 Experienced Mechanics</span>
          <span>🚚 Free Pickup &amp; Drop (20km)</span>
          <span>⚙️ Extra Fittings &amp; Accessories</span>
          <span>✨ Wash &amp; Polish</span>
          <span>💬 Direct WhatsApp Support</span>
        </div>
      </section>

      {/* 3. Popular Bike & Scooter Brands (Moving Right to Left, Transparent with Glow) */}
      <section className="py-16 w-full max-w-[100vw] overflow-hidden border-b border-gray-800">
        <div className="container mx-auto px-4 text-center mb-10">
          <h2 className="text-3xl font-extrabold mb-2">
            Popular Bike &amp; Scooter{" "}
            <span className="text-red-600">Brands We Service</span>
          </h2>
          <p className="text-gray-400 text-sm">
            From daily scooters to performance motorcycles — we service them all
          </p>
        </div>

        <div className="relative w-full overflow-hidden py-10">
          <div className="marquee-track flex items-center gap-14">
            {[...bikeBrands, ...bikeBrands].map((brand, index) => (
              <div
                key={index}
                className="logo-hover flex-shrink-0 flex items-center justify-center px-4 cursor-pointer"
              >
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="h-14 w-auto max-w-[140px] object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Popular Services & Pricing Cards */}
      <section className="py-20 container mx-auto px-4 max-w-6xl border-b border-gray-800">
        <div className="text-center mb-12">
          <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-2">
            GENERAL SERVICE • ENGINE OIL • REPAIRS • PUNCTURE
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-3">
            Popular Services &amp; <span className="text-red-600">Pricing</span>
          </h2>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            Transparent starting prices for everyday bike maintenance and
            repairs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pricingPackages.map((pkg, idx) => (
            <div
              key={idx}
              className={`card-hover relative flex flex-col justify-between p-6 rounded-2xl bg-gray-900/90 backdrop-blur-sm ${
                pkg.popular
                  ? "border-2 border-red-600 shadow-[0_0_25px_rgba(220,38,38,0.25)]"
                  : "border border-white hover:border-red-600"
              }`}
            >
              {pkg.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-red-600 text-white text-[11px] font-extrabold px-4 py-1 rounded-full tracking-wider uppercase whitespace-nowrap">
                  MOST POPULAR
                </span>
              )}

              <div>
                <div className="w-11 h-11 rounded-xl bg-black border border-gray-800 flex items-center justify-center text-xl mb-4">
                  {pkg.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-1">
                  {pkg.title}
                </h3>
                <p className="text-xs text-gray-400 mb-5">{pkg.subtitle}</p>

                <p className="text-[11px] uppercase tracking-wider text-gray-400">
                  FROM
                </p>
                <p
                  className={`text-3xl font-extrabold mb-6 ${
                    pkg.popular ? "text-red-500" : "text-white"
                  }`}
                >
                  {pkg.price}
                </p>

                <ul className="space-y-2.5 mb-8 text-sm text-gray-300">
                  {pkg.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-green-400 font-bold">✓</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={createWhatsAppLink(`${pkg.title} (${pkg.price})`)}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn-hover block w-full text-center py-3 rounded-lg font-bold text-sm ${
                  pkg.popular
                    ? "bg-red-600 text-white hover:bg-red-700"
                    : "bg-black border border-white text-white hover:bg-red-600 hover:border-red-600"
                }`}
              >
                Book Now
              </a>
            </div>
          ))}
        </div>

        {/* Button Directing to Services & Packages Page */}
        <div className="text-center mt-12">
          <Link
            href="/services"
            className="btn-hover inline-block bg-red-600 text-white px-8 py-4 rounded-xl font-bold text-base hover:bg-red-700 shadow-[0_0_20px_rgba(220,38,38,0.35)]"
          >
            Explore All Services &amp; Packages →
          </Link>
        </div>
      </section>

      {/* 5. Bangalore Service Locations & 20km Free Pickup/Drop */}
      <section className="py-20 container mx-auto px-4 max-w-6xl border-b border-gray-800">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-3">
            Service Locations Across{" "}
            <span className="text-red-600">Bangalore</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto text-base mb-5">
            We provide bike pickup, servicing, and drop across multiple
            locations in Bangalore. Our expert mechanics are ready to serve you
            wherever you are.
          </p>

          {/* 20km Free Pickup & Drop Banner */}
          <div className="card-hover inline-block bg-red-600/15 border border-red-600 text-white px-6 py-3 rounded-xl text-sm sm:text-base font-semibold">
            🚚 Free pickup and drop available within{" "}
            <span className="text-red-500 font-extrabold">20km radius</span> of
            Bangalore.{" "}
            <span className="text-gray-300 font-normal">
              If above 20km, fees will be charged.
            </span>
          </div>
        </div>

        {/* Location Badges */}
        <div className="flex flex-wrap justify-center gap-3 mt-10">
          {bangaloreLocations.map((loc, idx) => (
            <span
              key={idx}
              className="badge-hover inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-900/90 border border-white/40 hover:border-red-600 text-gray-200 hover:text-white text-sm font-medium cursor-default"
            >
              <span className="text-red-500">📍</span>
              {loc}
            </span>
          ))}
        </div>
      </section>

      {/* 6. Why Choose Us (9-Card Balanced Grid) */}
      <section className="py-20 container mx-auto px-4 max-w-6xl">
        <div className="mb-12">
          <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-2">
            WHY CHOOSE DREAM MOTO WORK?
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold max-w-xl leading-snug">
            Everything you need for a smooth bike service experience
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((item, idx) => (
            <div
              key={idx}
              className="card-hover p-7 bg-gray-900/85 backdrop-blur-sm rounded-xl border border-white hover:border-red-600 group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="text-3xl">{item.icon}</div>
                {item.rating && (
                  <span className="text-yellow-400 text-sm tracking-widest font-bold bg-yellow-400/10 border border-yellow-400/30 px-3 py-1 rounded-full">
                    {item.rating}
                  </span>
                )}
              </div>
              <h3 className="text-xl font-bold mb-3 text-white group-hover:text-red-500 transition duration-300">
                {item.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
