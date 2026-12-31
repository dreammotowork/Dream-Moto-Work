export default function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-40 bg-black/95 backdrop-blur-md border-t border-gray-800 py-2.5 px-4">
      <div className="container mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-1.5 text-center sm:text-left">
        {/* Brand & Credit */}
        <div>
          <p className="text-gray-300 text-xs sm:text-sm">
            © 2026 <span className="font-bold text-white">DREAM MOTO</span>{" "}
            <span className="font-bold text-red-600">WORK</span>. All Rights
            Reserved.
          </p>
          <p className="text-gray-500 text-[11px] sm:text-xs">
            Built by{" "}
            <a
              href="https://portfolio-shuaib-ahmed.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-red-500 transition font-medium underline-offset-2 hover:underline"
            >
              Shaik Shuaib Ahmed
            </a>
          </p>
        </div>

        {/* Visible Phone & Instagram Links */}
        <div className="flex items-center gap-3 text-xs sm:text-sm">
          <a
            href="tel:+919108222006"
            className="text-gray-200 hover:text-red-500 transition font-semibold"
          >
            📞 +91 91082 22006
          </a>
          <span className="text-gray-700">|</span>
          <a
            href="https://www.instagram.com/dream_moto_work/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-200 hover:text-red-500 transition font-semibold"
          >
            📸 dream_motor_work
          </a>
        </div>
      </div>
    </footer>
  );
}
