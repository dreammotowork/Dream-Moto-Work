export default function Contact() {
  const mapDirectionsUrl =
    "https://maps.google.com/maps?q=12.9555775%2C77.5881294&z=17&hl=en";
  const mapEmbedUrl =
    "https://maps.google.com/maps?q=12.9555775,77.5881294&z=17&output=embed";
  const instagramUrl = "https://www.instagram.com/dream_moto_work/";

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

  return (
    <div className="bg-transparent text-white min-h-screen pb-20">
      {/* Page Header */}
      <section className="pt-12 pb-12 text-center px-4 border-b border-gray-800">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-wider">
          CONTACT <span className="text-red-600">&amp; ENQUIRY</span>
        </h1>
        <div className="w-24 h-1 bg-red-600 mx-auto"></div>
      </section>

      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Information Column */}
          <div className="card-hover bg-gray-900/90 backdrop-blur-sm p-8 rounded-xl border border-white hover:border-red-600">
            <h2 className="text-2xl font-bold mb-8 text-white border-b border-gray-800 pb-4">
              Garage Information
            </h2>

            <div className="space-y-7">
              <div className="flex gap-4">
                <span className="text-red-500 text-2xl">👤</span>
                <div>
                  <h3 className="font-bold text-white text-lg tracking-wide">
                    Owner &amp; Contact
                  </h3>
                  <p className="text-gray-300 mt-1 font-semibold">
                    SYEED AHMED
                  </p>
                  <a
                    href="tel:+919108222006"
                    className="text-red-400 hover:text-red-300 font-bold text-base inline-block mt-0.5"
                  >
                    +91 91082 22006
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="text-red-500 text-2xl">📍</span>
                <div>
                  <h3 className="font-bold text-white text-lg tracking-wide">
                    Visit Our Workshop
                  </h3>
                  <p className="text-gray-400 mt-1 leading-relaxed">
                    Shop No. 1, 4th Cross, H. Siddaiah Road,
                    <br />
                    Bengaluru, Karnataka 560027
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="text-red-500 text-2xl">⏰</span>
                <div>
                  <h3 className="font-bold text-white text-lg tracking-wide">
                    Working Hours
                  </h3>
                  <p className="text-gray-400 mt-1 leading-relaxed">
                    Monday – Saturday: 11:00 AM – 11:00 PM
                    <br />
                    Sunday: Optional (Call before visiting)
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="text-red-500 text-2xl">🚚</span>
                <div>
                  <h3 className="font-bold text-white text-lg tracking-wide">
                    Pickup &amp; Drop Service
                  </h3>
                  <p className="text-gray-400 mt-1 leading-relaxed">
                    Free pickup and drop available within a 20km radius of
                    Bangalore. If above 20km, fees will be charged.
                  </p>
                </div>
              </div>

              {/* Instagram Row */}
              <div className="flex gap-4">
                <span className="text-red-500 text-2xl">📸</span>
                <div>
                  <h3 className="font-bold text-white text-lg tracking-wide">
                    Follow Us on Instagram
                  </h3>
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-red-400 hover:text-red-300 font-semibold text-base inline-block mt-1 hover:underline underline-offset-4"
                  >
                    @dream_motor_work
                  </a>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-gray-800 grid sm:grid-cols-2 gap-4">
                <a
                  href="tel:+919108222006"
                  className="btn-hover block w-full bg-red-600 text-white text-center py-3.5 rounded-lg font-bold text-base hover:bg-red-700 shadow-[0_0_15px_rgba(220,38,38,0.3)]"
                >
                  📞 Call Directly
                </a>
                <a
                  href={mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-hover block w-full bg-black border border-white text-white text-center py-3.5 rounded-lg font-bold text-base hover:bg-red-600 hover:border-red-600"
                >
                  🗺️ Get Directions
                </a>
              </div>
            </div>
          </div>

          {/* Map Column */}
          <div className="card-hover bg-gray-900 rounded-xl overflow-hidden min-h-[420px] border border-white hover:border-red-600 group relative">
            <iframe
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="DREAM MOTO WORK Location"
              className="absolute inset-0"
            ></iframe>
          </div>
        </div>
      </div>

      {/* Service Locations Across Bangalore */}
      <section className="py-16 container mx-auto px-4 max-w-6xl border-t border-gray-800">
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
    </div>
  );
}
