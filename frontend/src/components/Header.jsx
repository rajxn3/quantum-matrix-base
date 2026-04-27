import { useState } from "react";
import * as Icons from "lucide-react";

function Header({ logo_text = "FORGE GYM LABS", nav_links = [] }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const defaultLinks = [
    { label: "WOD", route: "#wod" },
    { label: "Schedule & Pricing", route: "#schedule" },
    { label: "Coaches", route: "#coaches" },
    { label: "Events", route: "#events" },
    { label: "Gallery", route: "#gallery" },
    { label: "Free Trial", route: "#trial" },
  ];

  const links = nav_links.length > 0 ? nav_links : defaultLinks;

  const MenuIcon = Icons.Menu;
  const XIcon = Icons.X;

  return (
    <header className="fixed top-0 left-0 right-0 z-30 bg-[#222222] h-24 flex items-center">
      <div className="w-full max-w-screen-xl mx-auto px-4 flex items-center justify-between h-full">
        <a
          href="#"
          className="font-anton text-2xl font-bold uppercase tracking-widest text-[#FFD600] hover:opacity-80 transition-opacity duration-150 select-none"
        >
          {logo_text}
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <a
              key={link.route}
              href={link.route}
              className="font-inter text-sm font-bold uppercase tracking-widest text-white relative group transition-colors duration-150"
            >
              {link.label}
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#FFD600] group-hover:w-full transition-all duration-200 ease-out" />
            </a>
          ))}
        </nav>

        <button
          className="md:hidden flex items-center justify-center text-white hover:text-[#FFD600] transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#FFD600] focus:ring-offset-2 focus:ring-offset-[#222222] rounded"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <XIcon size={28} strokeWidth={2.5} /> : <MenuIcon size={28} strokeWidth={2.5} />}
        </button>
      </div>

      {menuOpen && (
        <div className="absolute top-24 left-0 right-0 bg-[#111111] border-t-2 border-[#FFD600] flex flex-col px-4 py-6 gap-4 md:hidden">
          {links.map((link) => (
            <a
              key={link.route}
              href={link.route}
              onClick={() => setMenuOpen(false)}
              className="font-inter text-sm font-bold uppercase tracking-widest text-white hover:text-[#FFD600] transition-colors duration-150 py-2 border-b border-white/10 last:border-b-0"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

export default Header;
