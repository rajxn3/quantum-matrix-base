import { useState, useCallback, useEffect, useRef } from "react";
import { faker } from "@faker-js/faker";
import * as Icons from "lucide-react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import CartDrawer from "../components/CartDrawer";
import Footer from "../components/Footer";

const CATEGORIES = ["Shirts", "Pants", "Jackets", "Accessories"];

const CATEGORY_META = {
  Shirts: {
    keywords: "men athletic training shirt apparel",
    badges: ["NEW DROP", "BESTSELLER", null, null, "LIMITED"],
  },
  Pants: {
    keywords: "men gym training pants athletic wear",
    badges: [null, "BESTSELLER", "NEW DROP", null],
  },
  Jackets: {
    keywords: "men bomber jacket athletic outerwear",
    badges: ["NEW DROP", null, "LIMITED", null],
  },
  Accessories: {
    keywords: "gym accessories cap gloves bag gear",
    badges: [null, "BESTSELLER", null, "LIMITED"],
  },
};

const PRODUCT_NAMES = {
  Shirts: [
    "OVERLOCK TRAINING TEE",
    "HEAVY GAUGE MUSCLE SHIRT",
    "FORGE DRY-TECH POLO",
    "COMBAT LONG-SLEEVE",
    "GRID-STITCH COMPRESSION TOP",
    "UTILITY HENLEY",
  ],
  Pants: [
    "TAPERED CARGO SWEATS",
    "HARDWEAR JOGGER",
    "FORGE TRACK PANT",
    "UTILITY CARGOS",
    "THERMAL TRAINING BOTTOMS",
    "SLIM WOVEN PANT",
  ],
  Jackets: [
    "SHELL BOMBER JACKET",
    "FORGE COACH JACKET",
    "HEAVYWEIGHT ZIP-UP",
    "WINDBREAKER PULLOVER",
    "TACTICAL OVERSHIRT",
    "INSULATED TRAINING JACKET",
  ],
  Accessories: [
    "FORGE STRUCTURED CAP",
    "LIFTING STRAPS PRO",
    "TACTICAL GYM BAG",
    "COMPRESSION GLOVES",
    "FORGE BEANIE",
    "RESISTANCE BAND SET",
  ],
};

function generateProducts() {
  const products = [];
  CATEGORIES.forEach((cat) => {
    const names = PRODUCT_NAMES[cat];
    const meta = CATEGORY_META[cat];
    names.forEach((name, i) => {
      const price = parseFloat((faker.number.float({ min: 34, max: 189, fractionDigits: 2 })).toFixed(2));
      const originalPrice = Math.random() > 0.5 ? parseFloat((price * faker.number.float({ min: 1.15, max: 1.45, fractionDigits: 2 })).toFixed(2)) : null;
      products.push({
        id: faker.string.uuid(),
        name,
        category: cat,
        price,
        originalPrice,
        rating: faker.number.float({ min: 3.5, max: 5, fractionDigits: 1 }),
        reviewCount: faker.number.int({ min: 12, max: 340 }),
        badge: meta.badges[i % meta.badges.length] ?? null,
        image: `https://images.pexels.com/photos/30885765/pexels-photo-30885765.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940}`,
      });
    });
  });
  return products;
}

const ALL_CATEGORIES = ["All", ...CATEGORIES];

function useCart() {
  const [items, setItems] = useState([]);

  const addItem = useCallback((product) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          variant: product.category,
          qty: 1,
        },
      ];
    });
  }, []);

  const updateQty = useCallback((id, qty) => {
    setItems((prev) => prev.map((i) => i.id === id ? { ...i, qty } : i));
  }, []);

  const removeItem = useCallback((id) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const count = items.reduce((sum, i) => sum + i.qty, 0);

  return { items, addItem, updateQty, removeItem, total, count };
}

function FadeUp({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.72, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function CartFloatButton({ count, onClick }) {
  const ShoppingBag = Icons.ShoppingBag || Icons.HelpCircle;
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.94 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      aria-label={`Open cart, ${count} item${count !== 1 ? "s" : ""}`}
      className="fixed bottom-8 right-6 z-40 flex items-center gap-3 px-5 py-3.5 rounded-full bg-[#21f0df] text-[#111418] font-inter font-bold text-sm tracking-widest uppercase shadow-[0_0_32px_rgba(33,240,223,0.45)] hover:shadow-[0_0_48px_rgba(33,240,223,0.65)] transition-shadow duration-300"
    >
      <ShoppingBag size={18} strokeWidth={2.5} />
      <span>Cart</span>
      <AnimatePresence mode="wait">
        {count > 0 && (
          <motion.span
            key={count}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="flex items-center justify-center w-5 h-5 rounded-full bg-[#111418] text-[#21f0df] text-[11px] font-black tabular-nums"
          >
            {count}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

function SiteHeader({ cartCount, onCartOpen }) {
  const ShoppingBag = Icons.ShoppingBag || Icons.HelpCircle;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={[
        "fixed top-0 left-0 right-0 z-30 transition-all duration-300",
        scrolled
          ? "bg-[#111418]/95 backdrop-blur-md border-b border-[#21f0df]/20 h-16"
          : "bg-transparent h-20",
      ].join(" ")}
    >
      <div className="w-full max-w-[1240px] mx-auto px-6 md:px-8 h-full flex items-center justify-between">
        <motion.a
          href="#"
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="flex items-baseline gap-1.5 select-none"
          aria-label="Forge Gym Labs home"
        >
          <span className="font-inter font-black text-xl tracking-[0.18em] uppercase text-white">
            FORGE
          </span>
          <span className="font-inter font-black text-xl tracking-[0.18em] uppercase text-[#21f0df]">
            GYM
          </span>
          <span className="font-inter font-light text-xl tracking-[0.18em] uppercase text-white/50">
            LABS
          </span>
        </motion.a>

        <nav className="hidden md:flex items-center gap-8">
          {ALL_CATEGORIES.filter((c) => c !== "All").map((cat, i) => (
            <motion.a
              key={cat}
              href={`#${cat.toLowerCase()}`}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut", delay: 0.08 * i }}
              className="font-inter text-xs font-bold uppercase tracking-[0.16em] text-white/50 hover:text-[#21f0df] transition-colors duration-200 relative group"
            >
              {cat}
              <span className="absolute left-0 -bottom-0.5 w-0 h-px bg-[#21f0df] group-hover:w-full transition-all duration-250" />
            </motion.a>
          ))}
        </nav>

        <motion.button
          onClick={onCartOpen}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.93 }}
          transition={{ duration: 0.16 }}
          aria-label={`Open cart (${cartCount} items)`}
          className="relative flex items-center gap-2 px-4 py-2 rounded-full border border-[#21f0df]/30 bg-[#21f0df]/5 hover:bg-[#21f0df]/15 hover:border-[#21f0df]/60 text-[#21f0df] transition-all duration-250"
        >
          <ShoppingBag size={16} strokeWidth={2} />
          <span className="font-inter text-xs font-bold uppercase tracking-widest hidden sm:block">
            Cart
          </span>
          <AnimatePresence mode="wait">
            {cartCount > 0 && (
              <motion.span
                key={cartCount}
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.4, opacity: 0 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="flex items-center justify-center w-4 h-4 rounded-full bg-[#21f0df] text-[#111418] text-[9px] font-black tabular-nums"
              >
                {cartCount}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </header>
  );
}

function HeroBanner({ onShopNow }) {
  return (
    <section className="relative w-full min-h-[72vh] flex items-end overflow-hidden bg-[#0e1012]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0e1012] via-[#111418] to-[#0a0c0e]" />
      <div className="absolute inset-0 opacity-[0.04]" style={undefined}>
        <div className="absolute inset-0"
          data-pattern="true"
          aria-hidden="true"
        />
      </div>
      <div className="absolute top-0 right-0 w-[55%] h-full overflow-hidden opacity-20">
        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#0e1012]" />
        <img
          src="img{{industrial gym dark weight training men athletic apparel moody}"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center grayscale contrast-125 brightness-75"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0e1012] to-transparent" />

      <div className="relative z-10 w-full max-w-[1240px] mx-auto px-6 md:px-8 pb-16 pt-40">
        <FadeUp delay={0.05}>
          <span className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full border border-[#21f0df]/25 bg-[#21f0df]/5 text-[#21f0df] font-inter text-[10px] font-bold uppercase tracking-[0.22em]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#21f0df] animate-pulse" />
            New Season Drop — Men's Collection
          </span>
        </FadeUp>
        <FadeUp delay={0.12}>
          <h1 className="font-inter font-black text-[clamp(2.8rem,8vw,7rem)] leading-[0.92] tracking-[-0.03em] uppercase text-white mb-2">
            BUILT
          </h1>
        </FadeUp>
        <FadeUp delay={0.2}>
          <h1 className="font-inter font-black text-[clamp(2.8rem,8vw,7rem)] leading-[0.92] tracking-[-0.03em] uppercase">
            <span className="text-[#21f0df] [text-shadow:0_0_40px_rgba(33,240,223,0.4)]">
              FOR IRON.
            </span>
          </h1>
        </FadeUp>
        <FadeUp delay={0.28}>
          <p className="mt-6 text-white/40 font-inter text-base font-normal tracking-wide max-w-md leading-relaxed">
            Performance menswear forged in the industrial lab. Shirts, pants, jackets, and accessories engineered for the grind.
          </p>
        </FadeUp>
        <FadeUp delay={0.36}>
          <div className="mt-8 flex items-center gap-4">
            <motion.button
              onClick={onShopNow}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="px-8 py-3.5 rounded-[12px] bg-[#21f0df] text-[#111418] font-inter font-black text-sm tracking-[0.14em] uppercase shadow-[0_0_32px_rgba(33,240,223,0.3)] hover:shadow-[0_0_48px_rgba(33,240,223,0.5)] transition-shadow duration-300"
            >
              Shop Collection
            </motion.button>
            <span className="text-white/25 font-inter text-xs tracking-widest uppercase">
              Free shipping over $150
            </span>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

function FilterBar({ active, onChange, counts }) {
  return (
    <div className="w-full max-w-[1240px] mx-auto px-6 md:px-8">
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {ALL_CATEGORIES.map((cat) => (
          <motion.button
            key={cat}
            onClick={() => onChange(cat)}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.14 }}
            aria-pressed={active === cat}
            className={[
              "flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-full font-inter text-xs font-bold uppercase tracking-[0.14em] border transition-all duration-200",
              active === cat
                ? "bg-[#21f0df] text-[#111418] border-[#21f0df] shadow-[0_0_16px_rgba(33,240,223,0.3)]"
                : "bg-white/[0.04] text-white/50 border-white/[0.08] hover:text-white hover:border-white/20 hover:bg-white/[0.08]",
            ].join(" ")}
          >
            <span>{cat}</span>
            {counts[cat] != null && (
              <span
                className={[
                  "text-[10px] tabular-nums",
                  active === cat ? "text-[#111418]/60" : "text-white/25",
                ].join(" ")}
              >
                {counts[cat]}
              </span>
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
}

function SearchBar({ value, onChange }) {
  const SearchIcon = Icons.Search || Icons.HelpCircle;
  const XIcon = Icons.X || Icons.HelpCircle;
  return (
    <div className="w-full max-w-[1240px] mx-auto px-6 md:px-8">
      <div className="relative flex items-center">
        <SearchIcon
          size={15}
          className="absolute left-4 text-white/30 pointer-events-none"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.currentTarget.value)}
          placeholder="Search products..."
          aria-label="Search products"
          className="w-full md:w-72 pl-10 pr-9 py-2.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-white placeholder-white/25 font-inter text-sm focus:outline-none focus:border-[#21f0df]/50 focus:bg-white/[0.07] transition-all duration-200"
        />
        {value && (
          <button
            onClick={() => onChange("")}
            aria-label="Clear search"
            className="absolute right-3 text-white/30 hover:text-white transition-colors duration-150"
          >
            <XIcon size={13} />
          </button>
        )}
      </div>
    </div>
  );
}

function SortSelect({ value, onChange }) {
  const ChevronDown = Icons.ChevronDown || Icons.HelpCircle;
  const SORTS = [
    { value: "featured", label: "Featured" },
    { value: "price-asc", label: "Price: Low to High" },
    { value: "price-desc", label: "Price: High to Low" },
    { value: "rating", label: "Top Rated" },
  ];
  return (
    <div className="w-full max-w-[1240px] mx-auto px-6 md:px-8 flex items-center justify-end">
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.currentTarget.value)}
          aria-label="Sort products"
          className="appearance-none pl-4 pr-9 py-2.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-white/60 font-inter text-xs font-semibold uppercase tracking-wider focus:outline-none focus:border-[#21f0df]/50 cursor-pointer transition-all duration-200 hover:border-white/20"
        >
          {SORTS.map((s) => (
            <option key={s.value} value={s.value} className="bg-[#111418] text-white">
              {s.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={13}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none"
        />
      </div>
    </div>
  );
}

function ProductCard({ product, onAddToCart }) {
  const [added, setAdded] = useState(false);
  const ShoppingBag = Icons.ShoppingBag || Icons.HelpCircle;
  const Check = Icons.Check || Icons.HelpCircle;
  const Star = Icons.Star || Icons.HelpCircle;

  const handleAdd = () => {
    if (added) return;
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.36, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className="group relative flex flex-col bg-[#111418] rounded-[20px] overflow-hidden border border-white/[0.06] shadow-[0_8px_32px_rgba(0,0,0,0.55)] hover:border-[#21f0df]/40 hover:shadow-[0_0_0_1px_rgba(33,240,223,0.15),0_16px_48px_rgba(0,0,0,0.7)] transition-all duration-300"
    >
      <div className="relative overflow-hidden aspect-[3/4] bg-[#0e1012]">
        <img
          src={`https://images.pexels.com/photos/32262814/pexels-photo-32262814.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940}`}
          alt={product.name}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500 brightness-90"
          onError={(e) => {
            e.currentTarget.src = `https://placehold.co/400x533/111418/21f0df?text=${encodeURIComponent(product.name)}`;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111418]/80 via-transparent to-transparent" />
        {product.badge && (
          <span className="absolute top-3 left-3 bg-[#21f0df] text-[#111418] text-[9px] font-inter font-black uppercase tracking-[0.18em] px-2 py-1 rounded-[6px]">
            {product.badge}
          </span>
        )}
        <motion.button
          onClick={handleAdd}
          whileTap={{ scale: 0.92 }}
          transition={{ duration: 0.14 }}
          aria-label={added ? `${product.name} added to cart` : `Add ${product.name} to cart`}
          className={[
            "absolute bottom-3 right-3 p-2.5 rounded-[12px] border transition-all duration-250 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0",
            added
              ? "bg-[#21f0df] border-[#21f0df] text-[#111418] shadow-[0_0_20px_rgba(33,240,223,0.5)]"
              : "bg-[#111418]/80 border-[#21f0df]/30 text-[#21f0df] hover:bg-[#21f0df] hover:border-[#21f0df] hover:text-[#111418] hover:shadow-[0_0_20px_rgba(33,240,223,0.4)] backdrop-blur-sm",
          ].join(" ")}
        >
          {added ? <Check size={15} strokeWidth={3} /> : <ShoppingBag size={15} strokeWidth={2} />}
        </motion.button>
      </div>

      <div className="flex flex-col gap-2 p-4">
        <span className="text-[#21f0df]/60 text-[9px] font-inter font-black uppercase tracking-[0.2em]">
          {product.category}
        </span>
        <h3 className="text-white font-inter font-bold text-sm leading-snug tracking-wide line-clamp-2 group-hover:text-[#21f0df] transition-colors duration-200">
          {product.name}
        </h3>
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <Star
              key={i}
              size={9}
              className={
                i <= Math.round(product.rating)
                  ? "text-[#21f0df] fill-[#21f0df]"
                  : "text-white/15"
              }
            />
          ))}
          <span className="text-white/25 text-[10px] font-inter ml-1">({product.reviewCount})</span>
        </div>
        <div className="flex items-center justify-between mt-1">
          <span className="text-white font-inter font-black text-base tracking-tight">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-white/25 font-inter text-xs line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
        <motion.button
          onClick={handleAdd}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.14 }}
          aria-label={added ? "Added to cart" : "Add to cart"}
          className={[
            "mt-1 w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-[10px] font-inter font-bold text-xs tracking-[0.14em] uppercase border transition-all duration-250",
            added
              ? "bg-[#21f0df] text-[#111418] border-[#21f0df] shadow-[0_0_16px_rgba(33,240,223,0.35)]"
              : "bg-transparent text-[#21f0df] border-[#21f0df]/30 hover:bg-[#21f0df]/10 hover:border-[#21f0df]/70",
          ].join(" ")}
        >
          {added ? (
            <><Check size={12} strokeWidth={3} /><span>Added</span></>
          ) : (
            <><ShoppingBag size={12} strokeWidth={2} /><span>Add to Cart</span></>
          )}
        </motion.button>
      </div>
    </motion.article>
  );
}

function CheckoutSuccessModal({ onClose }) {
  const Check = Icons.CheckCircle2 || Icons.Check || Icons.HelpCircle;
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      className="fixed inset-0 z-50 flex items-center justify-center px-6"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <motion.div
        initial={{ scale: 0.88, opacity: 0, y: 24 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.88, opacity: 0, y: 16 }}
        transition={{ duration: 0.28, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 w-full max-w-sm bg-[#111418] border border-[#21f0df]/30 rounded-[24px] p-10 flex flex-col items-center gap-5 text-center shadow-[0_0_60px_rgba(33,240,223,0.15)]"
      >
        <div className="w-16 h-16 rounded-full bg-[#21f0df]/10 border border-[#21f0df]/30 flex items-center justify-center">
          <Check size={28} className="text-[#21f0df]" />
        </div>
        <div>
          <h3 className="text-white font-inter font-black text-xl tracking-wide uppercase mb-2">
            Order Placed!
          </h3>
          <p className="text-white/40 font-inter text-sm leading-relaxed">
            Your order is confirmed. Gear ships within 2–3 business days.
          </p>
        </div>
        <button
          onClick={onClose}
          className="w-full py-3 rounded-[12px] bg-[#21f0df] text-[#111418] font-inter font-black text-sm tracking-[0.14em] uppercase hover:bg-white transition-colors duration-200"
        >
          Continue Shopping
        </button>
      </motion.div>
    </motion.div>
  );
}

function Home() {
  const [products] = useState(() => generateProducts());
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortMode, setSortMode] = useState("featured");
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [addedFlash, setAddedFlash] = useState(null);
  const shopRef = useRef(null);

  const { items, addItem, updateQty, removeItem, total, count } = useCart();

  const handleAddToCart = useCallback((product) => {
    addItem(product);
    setAddedFlash(product.id);
    setTimeout(() => setAddedFlash(null), 1400);
  }, [addItem]);

  const handleCheckout = () => {
    setCartOpen(false);
    setTimeout(() => setCheckoutSuccess(true), 220);
  };

  const handleCheckoutClose = () => {
    setCheckoutSuccess(false);
  };

  const scrollToShop = () => {
    shopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const categoryCounts = {
    All: products.length,
    ...CATEGORIES.reduce((acc, cat) => {
      acc[cat] = products.filter((p) => p.category === cat).length;
      return acc;
    }, {}),
  };

  const filtered = products
    .filter((p) => {
      const matchCat = activeCategory === "All" || p.category === activeCategory;
      const matchSearch = searchQuery === "" || p.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    })
    .sort((a, b) => {
      if (sortMode === "price-asc") return a.price - b.price;
      if (sortMode === "price-desc") return b.price - a.price;
      if (sortMode === "rating") return b.rating - a.rating;
      return 0;
    });

  return (
    <div className="min-h-screen bg-[#0e1012] text-white font-inter">
      <SiteHeader cartCount={count} onCartOpen={() => setCartOpen(true)} />

      <HeroBanner onShopNow={scrollToShop} />

      <AnimatePresence>
        {addedFlash && (
          <motion.div
            key="flash"
            initial={{ opacity: 0, y: -12, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: -8, x: "-50%" }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed top-24 left-1/2 z-50 flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#21f0df] text-[#111418] font-inter font-bold text-sm shadow-[0_0_24px_rgba(33,240,223,0.45)]"
          >
            <Icons.Check size={14} strokeWidth={3} />
            Added to cart
          </motion.div>
        )}
      </AnimatePresence>

      <main ref={shopRef} id="shop" className="w-full pb-24">
        <div className="w-full max-w-[1240px] mx-auto px-6 md:px-8 pt-12 pb-8">
          <FadeUp>
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="text-[#21f0df] font-inter text-[10px] font-black uppercase tracking-[0.22em] mb-2">
                  Men's Collection
                </p>
                <h2 className="font-inter font-black text-3xl md:text-4xl uppercase tracking-tight text-white">
                  The Full Range
                </h2>
              </div>
              <span className="text-white/20 font-inter text-xs tracking-widest uppercase hidden md:block">
                {filtered.length} product{filtered.length !== 1 ? "s" : ""}
              </span>
            </div>
          </FadeUp>
        </div>

        <div className="flex flex-col md:flex-row md:items-center gap-4 mb-8">
          <div className="flex-1">
            <FilterBar
              active={activeCategory}
              onChange={setActiveCategory}
              counts={categoryCounts}
            />
          </div>
          <div className="flex items-center gap-3 px-6 md:px-0">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
            <SortSelect value={sortMode} onChange={setSortMode} />
          </div>
        </div>

        {CATEGORIES.map((cat) => {
          if (activeCategory !== "All" && activeCategory !== cat) return null;
          const catProducts = filtered.filter((p) => p.category === cat);
          if (catProducts.length === 0) return null;
          return (
            <section key={cat} id={cat.toLowerCase()} className="mb-16">
              <div className="w-full max-w-[1240px] mx-auto px-6 md:px-8">
                <FadeUp>
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-white/20 font-inter text-[10px] font-black uppercase tracking-[0.22em]">
                      {cat}
                    </span>
                    <div className="flex-1 h-px bg-white/[0.06]" />
                    <span className="text-white/20 font-inter text-[10px] tracking-widest">
                      {catProducts.length}
                    </span>
                  </div>
                </FadeUp>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 md:gap-6">
                  <AnimatePresence mode="popLayout">
                    {catProducts.map((product, idx) => (
                      <motion.div
                        key={product.id}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.32, ease: "easeOut", delay: idx * 0.04 }}
                      >
                        <ProductCard
                          product={product}
                          onAddToCart={handleAddToCart}
                        />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            </section>
          );
        })}

        {filtered.length === 0 && (
          <FadeUp>
            <div className="w-full max-w-[1240px] mx-auto px-6 md:px-8 py-24 flex flex-col items-center gap-4 text-center">
              <Icons.PackageSearch size={40} className="text-white/15" />
              <p className="text-white/40 font-inter font-semibold text-base">
                No products found
              </p>
              <button
                onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}
                className="text-[#21f0df] font-inter text-sm font-bold hover:underline underline-offset-4 transition-all duration-150"
              >
                Clear filters
              </button>
            </div>
          </FadeUp>
        )}

        <div className="w-full max-w-[1240px] mx-auto px-6 md:px-8 mt-4">
          <FadeUp>
            <div className="rounded-[20px] bg-[#111418] border border-[#21f0df]/15 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <p className="text-[#21f0df] font-inter text-[10px] font-black uppercase tracking-[0.22em] mb-2">
                  Free Delivery
                </p>
                <h3 className="text-white font-inter font-black text-xl md:text-2xl uppercase tracking-tight">
                  Orders Over $150
                </h3>
                <p className="text-white/35 font-inter text-sm mt-1">
                  Fast dispatch. No code needed.
                </p>
              </div>
              <div className="flex items-center gap-6">
                {[
                  { icon: "Truck", label: "Free Shipping" },
                  { icon: "RotateCcw", label: "30-Day Returns" },
                  { icon: "Shield", label: "Quality Guarantee" },
                ].map(({ icon, label }) => {
                  const Ic = Icons?.[icon] || Icons.HelpCircle;
                  return (
                    <div key={label} className="flex flex-col items-center gap-2">
                      <div className="w-10 h-10 rounded-full bg-[#21f0df]/10 border border-[#21f0df]/20 flex items-center justify-center">
                        <Ic size={16} className="text-[#21f0df]" />
                      </div>
                      <span className="text-white/40 font-inter text-[10px] uppercase tracking-widest text-center">
                        {label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </FadeUp>
        </div>
      </main>

      <CartFloatButton count={count} onClick={() => setCartOpen(true)} />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart_items={items}
        onUpdateQty={updateQty}
        onRemove={removeItem}
        onCheckout={handleCheckout}
        total={total}
      />

      <AnimatePresence>
        {checkoutSuccess && (
          <CheckoutSuccessModal onClose={handleCheckoutClose} />
        )}
      </AnimatePresence>

      <Footer
        address="14 Forge Way, Unit B, Brooklyn, NY 11207"
        open_hours="24 / 7"
        parking_info="FREE SHIPPING $150+"
      />
    </div>
  );
}

export default Home;
