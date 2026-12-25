import "./globals.css";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata = {
  title: "DREAM MOTO WORK | Professional Motorcycle Garage",
  description:
    "Expert motorcycle servicing, repairs, washing, and polishing with free pickup and drop within 20km radius of Bangalore.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-black text-white min-h-screen flex flex-col relative">
        {/* Global Fixed Logo Watermark on All Pages */}
        <div className="fixed inset-0 z-0 pointer-events-none flex items-center justify-center opacity-[0.08]">
          <Image
            src="/logo.jpeg"
            alt="Dream Moto Work Watermark"
            width={700}
            height={700}
            className="w-[80vw] max-w-2xl h-auto object-contain select-none"
          />
        </div>

        {/* Main Site Content Above Watermark */}
        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow pt-24 pb-20">{children}</main>
          <WhatsAppButton />
          <Footer />
        </div>
      </body>
    </html>
  );
}