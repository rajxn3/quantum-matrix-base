import { useState } from "react";
import * as Icons from "lucide-react";
import { motion } from "framer-motion";

function ProductCard({ image_url, title, category, price, onAddToCart }) {
  const [added, setAdded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleAddToCart = () => {
    if (added) return;
    setAdded(true);
    if (typeof onAddToCart === "function") {
      onAddToCart({ image_url, title, category, price });
    }
    setTimeout(() => setAdded(false), 2000);
  };

  const ShoppingBag = Icons?.["ShoppingBag"] || Icons.HelpCircle;
  const Check = Icons?.["Check"] || Icons.HelpCircle;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative flex flex-col rounded-[20px] border-2 border-[#111] bg-[#232323] overflow-hidden shadow-[0_8px_32px_0_rgba(0,0,0,0.72)] group"
      style={undefined}
    >
      <div className="relative w-full aspect-square overflow-hidden bg-[#1a1a1a]">
        <motion.img
          src={image_url || "https://placehold.co/600x600/1a1a1a/444?text=FORGE"}
          alt={title || "Product"}
          onError={(e) => {
            e.currentTarget.src = "https://placehold.co/600x600/1a1a1a/444?text=FORGE";
          }}
          animate={{ scale: isHovered ? 1.06 : 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full h-full object-cover grayscale contrast-110 brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#232323]/80 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-4 left-4">
          <span className="inline-block px-3 py-1 rounded-[6px] bg-[#111]/80 border border-[#333] text-[#b0b0b0] text-[10px] font-mono uppercase tracking-widest backdrop-blur-sm">
            {category || "Menswear"}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-4 p-6">
        <div className="flex flex-col gap-1">
          <h3 className="text-white text-xl font-bold leading-tight tracking-tight font-inter line-clamp-2">
            {title || "Product Title"}
          </h3>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-2xl font-black font-inter tracking-tight" style={undefined}>
            <span className="text-[#21f0df]">
              ${typeof price === "number" ? price.toFixed(2) : parseFloat(price || 0).toFixed(2)}
            </span>
          </span>
          <span className="text-[#555] text-xs font-mono uppercase tracking-wider">USD</span>
        </div>

        <motion.button
          onClick={handleAddToCart}
          whileTap={{ scale: 0.97 }}
          animate={
            isHovered && !added
              ? { boxShadow: "0 0 0 2px #21f0df, 0 0 24px 4px rgba(33,240,223,0.35)" }
              : added
              ? { boxShadow: "0 0 0 2px #21f0df, 0 0 32px 8px rgba(33,240,223,0.55)" }
              : { boxShadow: "0 0 0 0px transparent" }
          }
          transition={{ duration: 0.25, ease: "easeOut" }}
          disabled={added}
          aria-label={added ? "Added to cart" : "Add to cart"}
          className={[
            "w-full flex items-center justify-center gap-2 py-4 px-6 rounded-[8px] text-sm font-bold uppercase tracking-widest font-inter transition-colors duration-200 cursor-pointer border-0 outline-none",
            added
              ? "bg-[#21f0df] text-[#111] pointer-events-none"
              : "bg-[#21f0df] text-[#111] hover:bg-[#00e5d4] active:bg-[#00cfc0]",
          ].join(" ")}
        >
          {added ? (
            <>
              <Check size={16} strokeWidth={3} />
              <span>Added</span>
            </>
          ) : (
            <>
              <ShoppingBag size={16} strokeWidth={2.5} />
              <span>Add to Cart</span>
            </>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
}

export default ProductCard;
