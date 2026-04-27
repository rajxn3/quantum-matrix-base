import * as Icons from 'lucide-react';

export default function OrderSummary({ subtotal = 0, taxes = 0, total = 0 }) {
  const fmt = (val) =>
    Number(val).toLocaleString('en-US', { style: 'currency', currency: 'USD' });

  return (
    <div className="bg-[#111418] rounded-[20px] p-6 md:p-8 w-full">
      <div
        className="border-b border-[#232323] pb-1 mb-6"
        style={undefined}
      >
        <span className="block w-10 h-[3px] bg-[#21f0df] rounded-full" />
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium tracking-widest uppercase text-zinc-400 font-inter">
            Subtotal
          </span>
          <span className="text-base font-bold text-white font-mono tabular-nums">
            {fmt(subtotal)}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs font-medium tracking-widest uppercase text-zinc-600 font-inter">
            Taxes & Duties
          </span>
          <span className="text-sm font-normal text-zinc-500 font-mono tabular-nums">
            {fmt(taxes)}
          </span>
        </div>

        <div className="border-t border-[#232323] pt-5 mt-1 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icons.ShoppingBag
              size={16}
              className="text-[#21f0df]"
              strokeWidth={2.5}
            />
            <span className="text-sm font-semibold tracking-widest uppercase text-zinc-300 font-inter">
              Order Total
            </span>
          </div>
          <span className="text-2xl font-black text-white font-mono tabular-nums tracking-tight drop-shadow-[0_0_12px_rgba(33,240,223,0.45)]">
            {fmt(total)}
          </span>
        </div>
      </div>
    </div>
  );
}
