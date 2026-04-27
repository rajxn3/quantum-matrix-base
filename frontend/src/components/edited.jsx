import { useState } from "react";
import * as Icons from "lucide-react";

function Header({ cart_count = 0 }) {
  const [hovered, setHovered] = useState(false);

  const CartIcon = Icons?.ShoppingCart || Icons.HelpCircle;

  return (
    <header
      className="fixed top-0 left-0 right-0 z-30 h-[70px] flex items-center"
      style={{}}
    >
      <div className="absolute inset-0 bg-[#232323] border-b border-white/5" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#111418]/60 via-transparent to-[#111418]/40 pointer-events-none" />

      <div className="relative w-full max-w-[1240px] mx-auto px-6 flex items-center justify-between h-full">
        <a
          href="#"
          className="font-inter text-xl font-black uppercase tracking-[0.18em] text-white select-none hover:text-[#21f0df] transition-colors duration-200"
        >
          FORGE
          <span className="text-[#21f0df] ml-1">GYM</span>
          <span className="text-white/40 ml-1 font-light tracking-widest text-sm align-middle">LABS</span>
        </a>

        <button
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          aria-label={`Cart, ${cart_count} item${cart_count !== 1 ? "s" : ""}`}
          className="relative flex items-center justify-center w-11 h-11 rounded-[20px] bg-white/5 border border-white/10 text-white transition-all duration-200 hover:bg-[#21f0df]/10 hover:border-[#21f0df]/40 hover:text-[#21f0df] focus:outline-none focus:ring-2 focus:ring-[#21f0df]/50 focus:ring-offset-2 focus:ring-offset-[#232323]"
        >
          <CartIcon
            size={20}
            strokeWidth={hovered ? 2.5 : 2}
            className="transition-all duration-200"
          />
          {cart_count > 0 && (
            <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full bg-red-500 text-white text-[10px] font-black leading-none border-2 border-[#232323] tabular-nums">
              {cart_count > 99 ? "99+" : cart_count}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}

export default Header;
