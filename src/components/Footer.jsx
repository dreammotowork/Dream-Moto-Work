export default function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-40 bg-black/95 backdrop-blur-md border-t border-gray-800 py-2.5 px-4 text-center">
      <p className="text-gray-300 text-xs sm:text-sm">
        © 2026 <span className="font-bold text-white">DREAM MOTO</span>{" "}
        <span className="font-bold text-red-600">WORK</span>. All Rights Reserved.
      </p>
      <p className="text-gray-500 text-[11px] sm:text-xs mt-0.5">
        Built by{" "}
        <a
          href="https://www.linkedin.com/in/shuaib-ssa2698"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-red-500 transition font-medium underline-offset-2 hover:underline"
        >
          Shaik Shuaib Ahmed
        </a>
      </p>
    </footer>
  );
}