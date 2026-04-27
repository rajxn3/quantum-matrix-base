import { useEffect, useRef } from "react";
import * as Icons from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function CartItem({ item, onUpdateQty, onRemove }) {
  const MinusIcon = Icons.Minus || Icons.HelpCircle;
  const PlusIcon = Icons.Plus || Icons.HelpCircle;
  const TrashIcon = Icons.Trash2 || Icons.HelpCircle;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 40, scale: 0.95 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className="flex gap-4 p-4 rounded-[20px] bg-white/[0.03] border border-white/[0.07] hover:border-[#21f0df]/30 transition-colors duration-300"
    >
      <div className="relative flex-shrink-0 w-20 h-24 rounded-2xl overflow-hidden bg-white/5">
        <img
          src={item.image || "img{{men's wear product flat lay clothing apparel}"}
          alt={item.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.src = "https://placehold.co/80x96/1b1b1e/21f0df?text=ITEM";
          }}
        />
      </div>

      <div className="flex flex-col flex-1 min-w-0 gap-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-white font-inter font-semibold text-sm tracking-wide truncate leading-tight">
              {item.name}
            </p>
            {item.variant && (
              <p className="text-white/40 font-inter text-xs mt-0.5 tracking-widest uppercase">
                {item.variant}
              </p>
            )}
          </div>
          <button
            onClick={() => onRemove(item.id)}
            aria-label="Remove item"
            className="flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-full text-white/30 hover:text-red-400 hover:bg-red-400/10 transition-all duration-200"
          >
            <TrashIcon size={13} />
          </button>
        </div>

        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-0.5">
            <button
              onClick={() => onUpdateQty(item.id, Math.max(1, item.qty - 1))}
              aria-label="Decrease quantity"
              className="w-7 h-7 flex items-center justify-center rounded-full text-white/50 hover:text-[#21f0df] hover:bg-[#21f0df]/10 transition-all duration-200"
            >
              <MinusIcon size={12} />
            </button>
            <span className="w-6 text-center text-white font-inter font-bold text-xs tabular-nums">
              {item.qty}
            </span>
            <button
              onClick={() => onUpdateQty(item.id, item.qty + 1)}
              aria-label="Increase quantity"
              className="w-7 h-7 flex items-center justify-center rounded-full text-white/50 hover:text-[#21f0df] hover:bg-[#21f0df]/10 transition-all duration-200"
            >
              <PlusIcon size={12} />
            </button>
          </div>

          <p className="text-[#21f0df] font-inter font-bold text-sm tabular-nums">
            ${((item.price || 0) * item.qty).toFixed(2)}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

function OrderSummary({ total }) {
  const tax = total * 0.08;
  const shipping = total > 150 ? 0 : 12.99;
  const grandTotal = total + tax + shipping;

  return (
    <div className="rounded-[20px] bg-white/[0.03] border border-white/[0.07] p-5 space-y-3">
      <p className="text-white/40 font-inter text-xs tracking-[0.18em] uppercase font-semibold mb-4">
        Order Summary
      </p>

      <div className="space-y-2.5">
        <div className="flex justify-between items-center">
          <span className="text-white/50 font-inter text-sm">Subtotal</span>
          <span className="text-white font-inter text-sm font-medium tabular-nums">
            ${total.toFixed(2)}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-white/50 font-inter text-sm">Shipping</span>
          <span className="font-inter text-sm font-medium tabular-nums">
            {shipping === 0 ? (
              <span className="text-[#21f0df]">
                Free
              </span>
            ) : (
              <span className="text-white">${shipping.toFixed(2)}</span>
            )}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-white/50 font-inter text-sm">Tax (est.)</span>
          <span className="text-white font-inter text-sm font-medium tabular-nums">
            ${tax.toFixed(2)}
          </span>
        </div>
      </div>

      <div className="h-px bg-white/[0.08] my-2" />

      <div className="flex justify-between items-center">
        <span className="text-white font-inter font-bold text-base tracking-wide">
          Total
        </span>
        <span className="text-[#21f0df] font-inter font-bold text-lg tabular-nums">
          ${grandTotal.toFixed(2)}
        </span>
      </div>

      {shipping > 0 && (
        <p className="text-white/25 font-inter text-[11px] text-center">
          Free shipping on orders over $150
        </p>
      )}
    </div>
  );
}

function CheckoutSection({ onCheckout, itemCount }) {
  const ArrowRightIcon = Icons.ArrowRight || Icons.HelpCircle;
  const LockIcon = Icons.Lock || Icons.HelpCircle;

  return (
    <div className="space-y-3">
      <motion.button
        onClick={onCheckout}
        whileHover={{ scale: 1.015 }}
        whileTap={{ scale: 0.985 }}
        transition={{ duration: 0.15, ease: "easeOut" }}
        disabled={itemCount === 0}
        aria-label="Proceed to checkout"
        className="w-full flex items-center justify-center gap-3 py-4 px-8 rounded-[20px] bg-[#21f0df] text-[#111418] font-inter font-bold text-sm tracking-[0.1em] uppercase hover:bg-white transition-colors duration-250 disabled:opacity-30 disabled:cursor-not-allowed shadow-[0_0_24px_rgba(33,240,223,0.25)] hover:shadow-[0_0_36px_rgba(33,240,223,0.45)] transition-shadow"
      >
        <span>Checkout</span>
        <ArrowRightIcon size={16} />
      </motion.button>

      <div className="flex items-center justify-center gap-2 text-white/25">
        <LockIcon size={11} />
        <span className="font-inter text-[11px] tracking-wide">
          Secure & encrypted checkout
        </span>
      </div>
    </div>
  );
}

function EmptyCart({ onClose }) {
  const ShoppingBagIcon = Icons.ShoppingBag || Icons.HelpCircle;
  const ArrowLeftIcon = Icons.ArrowLeft || Icons.HelpCircle;

  return (
    <div className="flex flex-col items-center justify-center flex-1 gap-6 px-8 text-center">
      <div className="w-20 h-20 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center">
        <ShoppingBagIcon size={32} className="text-white/20" />
      </div>
      <div className="space-y-2">
        <p className="text-white font-inter font-bold text-lg tracking-wide">
          Your cart is empty
        </p>
        <p className="text-white/35 font-inter text-sm leading-relaxed">
          Add items from the collection to get started.
        </p>
      </div>
      <button
        onClick={onClose}
        className="flex items-center gap-2 text-[#21f0df] font-inter font-semibold text-sm tracking-wide hover:gap-3 transition-all duration-200"
      >
        <ArrowLeftIcon size={14} />
        Continue Shopping
      </button>
    </div>
  );
}

function CartDrawer({ cart_items = [], onUpdateQty, onRemove, onCheckout, total = 0, isOpen, onClose }) {
  const XIcon = Icons.X || Icons.HelpCircle;
  const ShoppingCartIcon = Icons.ShoppingCart || Icons.HelpCircle;
  const drawerRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  const itemCount = cart_items.reduce((sum, item) => sum + (item.qty || 0), 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            key="drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{
              duration: 0.28,
              ease: [0.32, 0.72, 0, 1],
            }}
            className="fixed top-0 right-0 z-50 h-screen w-full max-w-[400px] flex flex-col bg-[#1b1b1e] border-l-2 border-[#21f0df]/40 shadow-[-8px_0_40px_rgba(0,0,0,0.6)]"
          >
            <div className="flex items-center justify-between px-6 pt-6 pb-5 border-b border-white/[0.07] flex-shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#21f0df]/10 flex items-center justify-center">
                  <ShoppingCartIcon size={15} className="text-[#21f0df]" />
                </div>
                <div>
                  <h2 className="text-white font-inter font-bold text-base tracking-wide">
                    Your Cart
                  </h2>
                  <p className="text-white/35 font-inter text-xs">
                    {itemCount === 0
                      ? "No items"
                      : `${itemCount} item${itemCount !== 1 ? "s" : ""}`}
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                aria-label="Close cart"
                className="w-9 h-9 flex items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-white/40 hover:text-white hover:border-white/20 hover:bg-white/[0.07] transition-all duration-200"
              >
                <XIcon size={16} />
              </button>
            </div>

            {cart_items.length === 0 ? (
              <EmptyCart onClose={onClose} />
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-5 py-5 space-y-3 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10">
                  <AnimatePresence mode="popLayout">
                    {cart_items.map((item) => (
                      <CartItem
                        key={item.id}
                        item={item}
                        onUpdateQty={onUpdateQty}
                        onRemove={onRemove}
                      />
                    ))}
                  </AnimatePresence>
                </div>

                <div className="flex-shrink-0 px-5 pb-6 pt-4 border-t border-white/[0.07] space-y-4 bg-[#1b1b1e]">
                  <OrderSummary total={total} />
                  <CheckoutSection onCheckout={onCheckout} itemCount={itemCount} />
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default CartDrawer;
