import { Link } from "wouter";
import { Menu, ArrowUpRight } from "lucide-react";

export function Navbar() {
  return (
    <nav className="absolute top-0 w-full z-50 px-4 sm:px-6 py-5 sm:py-6 flex items-center justify-between pointer-events-none">
      {/* Left: Brand logo */}
      <div className="flex items-center pointer-events-auto">
        <Link href="/">
          <span className="text-2xl sm:text-3xl font-bold tracking-tight text-white flex items-start">
            brighter
            <span className="text-primary text-lg sm:text-xl ml-0.5 leading-none">+</span>
          </span>
        </Link>
      </div>

      {/* Center: Frosted glass pill — hidden on mobile */}
      <div className="hidden md:flex items-center gap-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 pointer-events-auto">
        <button className="flex items-center gap-2 text-white hover:text-white/80 transition-colors text-sm font-medium uppercase tracking-wider">
          <Menu className="w-4 h-4" />
          Menu
        </button>
        <div className="w-px h-4 bg-white/20" />
        <Link href="#services" className="flex items-center gap-2 text-white hover:text-white/80 transition-colors text-sm font-medium uppercase tracking-wider">
          <span className="w-2 h-2 rounded-full bg-primary inline-block" />
          Discover Services
        </Link>
      </div>

      {/* Right: CTA button — icon-only on small phones */}
      <div className="pointer-events-auto">
        {/* Mobile: icon-only */}
        <button className="md:hidden bg-white text-black hover:bg-gray-100 transition-colors w-10 h-10 rounded-full flex items-center justify-center">
          <ArrowUpRight className="w-4 h-4" />
        </button>
        {/* Desktop: full text */}
        <button className="hidden md:flex bg-white text-black hover:bg-gray-100 transition-colors px-6 py-3 rounded-full items-center gap-2 text-sm font-bold uppercase tracking-wider">
          Let's Talk Now
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </nav>
  );
}
