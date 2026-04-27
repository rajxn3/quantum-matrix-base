import * as Icons from 'lucide-react';

export default function CheckoutSection({ disabled }) {
  return (
    <div className="sticky bottom-0 left-0 right-0 z-10 bg-[#111418] border-t border-white/10 p-6 flex flex-col gap-3">
      <button
        disabled={disabled}
        className="w-full py-4 px-8 rounded-full uppercase text-xl font-bold tracking-widest font-inter transition-all duration-300 flex items-center justify-center gap-2
          bg-[#21f0df] text-[#111418]
          shadow-[0_0_24px_4px_rgba(33,240,223,0.45)]
          hover:shadow-[0_0_40px_8px_rgba(33,240,223,0.65)]
          hover:scale-[1.02]
          active:scale-[0.98]
          disabled:opacity-30
          disabled:cursor-not-allowed
          disabled:shadow-none
          disabled:scale-100"
      >
        <Icons.ShoppingBag size={20} strokeWidth={2.5} />
        Checkout
      </button>
      <p className="text-center text-xs font-mono tracking-[0.2em] uppercase text-white/30 select-none">
        No payment processing on free plan
      </p>
    </div>
  );
}
