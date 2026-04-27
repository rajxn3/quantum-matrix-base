import * as Icons from 'lucide-react';

export default function CartItem({ title, image_url, quantity, price, onUpdateQty, onRemove }) {
  const category = 'APPAREL';

  return (
    <div className="flex flex-row items-center gap-3.5 min-w-80 w-full px-4 py-3.5 border-b border-[#222] bg-transparent">
      <div className="shrink-0 w-12 h-12 rounded-[4px] overflow-hidden border border-[#2a2a2a] bg-[#111418]">
        <img
          src={image_url}
          alt={title}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.src = 'https://placehold.co/48x48/111418/21f0df?text=IMG';
          }}
        />
      </div>

      <div className="flex flex-col justify-center flex-1 min-w-0 gap-0.5">
        <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#21f0df] truncate">
          {category}
        </span>
        <span className="text-[13px] font-bold tracking-[0.12em] uppercase text-white truncate leading-tight">
          {title}
        </span>
        <span className="text-[12px] font-semibold tracking-[0.1em] text-[#aaaaaa] mt-0.5">
          ${typeof price === 'number' ? price.toFixed(2) : price}
        </span>
      </div>

      <div className="flex flex-row items-center gap-1 shrink-0">
        <button
          aria-label="Decrease quantity"
          onClick={() => onUpdateQty(Math.max(1, quantity - 1))}
          className="w-7 h-7 flex items-center justify-center border border-[#333] bg-[#1a1a1a] text-white text-sm font-bold hover:bg-[#21f0df] hover:text-[#111418] hover:border-[#21f0df] transition-all duration-150 rounded-[4px] select-none"
        >
          <Icons.Minus size={12} strokeWidth={2.5} />
        </button>

        <span className="w-7 text-center text-[12px] font-bold tracking-[0.1em] uppercase text-white select-none">
          {quantity}
        </span>

        <button
          aria-label="Increase quantity"
          onClick={() => onUpdateQty(quantity + 1)}
          className="w-7 h-7 flex items-center justify-center border border-[#333] bg-[#1a1a1a] text-white text-sm font-bold hover:bg-[#21f0df] hover:text-[#111418] hover:border-[#21f0df] transition-all duration-150 rounded-[4px] select-none"
        >
          <Icons.Plus size={12} strokeWidth={2.5} />
        </button>
      </div>

      <button
        aria-label="Remove item"
        onClick={onRemove}
        className="shrink-0 w-7 h-7 flex items-center justify-center border border-[#3a1a1a] bg-transparent text-red-500 hover:bg-red-600 hover:text-white hover:border-red-600 transition-all duration-150 rounded-[4px] ml-1"
      >
        <Icons.X size={13} strokeWidth={2.5} />
      </button>
    </div>
  );
}