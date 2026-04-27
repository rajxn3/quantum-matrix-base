import * as Icons from "lucide-react";

function ProductGrid({ products, onAddToCart }) {
  return (
    <section className="w-full max-w-[1240px] mx-auto px-6 md:px-8 py-10">
      <div
        className="grid gap-8"
        style={undefined}
      >
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products && products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, onAddToCart }) {
  const ShoppingBag = Icons.ShoppingBag || Icons.HelpCircle;
  const Star = Icons.Star || Icons.HelpCircle;

  return (
    <article className="group relative flex flex-col bg-[#111418] rounded-[20px] overflow-hidden border border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.6)] hover:shadow-[0_0_0_1px_#21f0df,0_12px_48px_rgba(33,240,223,0.12)] transition-all duration-300 cursor-pointer">
      <div className="relative overflow-hidden aspect-[3/4] bg-[#1a1e23]">
        <img
          src={`https://placehold.co/400x533/1a1e23/21f0df?text=${encodeURIComponent(product.name || 'Product')}`}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.currentTarget.src = "https://placehold.co/400x533/1a1e23/21f0df?text=Product";
          }}
        />
        {product.badge && (
          <span className="absolute top-3 left-3 bg-[#21f0df] text-[#111418] text-[10px] font-bold font-inter uppercase tracking-widest px-2 py-1 rounded-[6px]">
            {product.badge}
          </span>
        )}
        <button
          onClick={() => onAddToCart && onAddToCart(product)}
          aria-label={`Add ${product.name} to cart`}
          className="absolute bottom-3 right-3 bg-[#232323] hover:bg-[#21f0df] text-[#21f0df] hover:text-[#111418] border border-[#21f0df]/30 hover:border-[#21f0df] rounded-[12px] p-2.5 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-[0_4px_16px_rgba(33,240,223,0.2)]"
        >
          <ShoppingBag size={16} strokeWidth={2} />
        </button>
      </div>

      <div className="flex flex-col gap-2 p-4">
        {product.category && (
          <span className="text-[#21f0df]/60 text-[10px] font-inter font-semibold uppercase tracking-[0.15em]">
            {product.category}
          </span>
        )}
        <h3 className="text-white font-inter font-semibold text-sm leading-snug line-clamp-2 group-hover:text-[#21f0df] transition-colors duration-200">
          {product.name}
        </h3>
        <div className="flex items-center gap-1 mt-0.5">
          {[1, 2, 3, 4, 5].map((i) => (
            <Star
              key={i}
              size={10}
              className={i <= Math.round(product.rating || 4) ? "text-[#21f0df] fill-[#21f0df]" : "text-white/20"}
            />
          ))}
          {product.reviewCount != null && (
            <span className="text-white/30 text-[10px] font-inter ml-1">({product.reviewCount})</span>
          )}
        </div>
        <div className="flex items-center justify-between mt-1">
          <span className="text-white font-inter font-bold text-base tracking-tight">
            ${typeof product.price === "number" ? product.price.toFixed(2) : product.price}
          </span>
          {product.originalPrice && (
            <span className="text-white/30 font-inter text-xs line-through">
              ${typeof product.originalPrice === "number" ? product.originalPrice.toFixed(2) : product.originalPrice}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProductGrid;
