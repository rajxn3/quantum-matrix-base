import { useState } from "react";
import * as Icons from "lucide-react";

const DEFAULT_IMAGES = [
  {
    id: "1",
    src: "https://images.pexels.com/photos/9958668/pexels-photo-9958668.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    name: "Marcus R.",
    quote: "Lost 40lbs in 6 months.",
  },
  {
    id: "2",
    src: "https://images.pexels.com/photos/36389472/pexels-photo-36389472.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    name: "Serena K.",
    quote: "Stronger than ever before.",
  },
  {
    id: "3",
    src: "https://images.pexels.com/photos/4720794/pexels-photo-4720794.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    name: "Derek T.",
    quote: "PR every single week.",
  },
  {
    id: "4",
    src: "https://images.pexels.com/photos/1552105/pexels-photo-1552105.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    name: "Alicia M.",
    quote: "The community keeps me coming.",
  },
  {
    id: "5",
    src: "https://images.pexels.com/photos/9602281/pexels-photo-9602281.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    name: "James H.",
    quote: "Best decision of my life.",
  },
  {
    id: "6",
    src: "https://images.pexels.com/photos/19132573/pexels-photo-19132573.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    name: "Priya N.",
    quote: "I found my power here.",
  },
  {
    id: "7",
    src: "https://images.pexels.com/photos/7672109/pexels-photo-7672109.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    name: "Cole B.",
    quote: "Zero excuses. All results.",
  },
  {
    id: "8",
    src: "https://images.pexels.com/photos/14604675/pexels-photo-14604675.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    name: "Zoe W.",
    quote: "Built different. Built here.",
  },
];

function GalleryTile({ image }) {
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="relative overflow-hidden cursor-pointer group"
      style={{}}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className={[
          "relative w-full aspect-square overflow-hidden",
          "rounded-[24px]",
          "border-2 border-[#222222]",
          "shadow-[4px_4px_0px_#000000]",
          "transition-all duration-200",
          hovered
            ? "shadow-[0px_0px_0px_3px_#FFD600,4px_4px_0px_#000000] z-10 scale-[1.03] border-[#FFD600]"
            : "border-[#222222]",
        ].join(" ")}
      >
        {imgError ? (
          <div className="w-full h-full bg-[#222222] flex items-center justify-center">
            <Icons.User className="text-[#FFD600]" size={48} />
          </div>
        ) : (
          <img
            src={image.src}
            alt={image.name}
            className={[
              "w-full h-full object-cover",
              "transition-transform duration-300",
              "grayscale contrast-110",
              hovered ? "scale-110 grayscale-0" : "scale-100",
            ].join(" ")}
            onError={(e) => {
              e.currentTarget.onerror = null;
              setImgError(true);
            }}
          />
        )}

        <div
          className={[
            "absolute inset-0 flex flex-col justify-end p-4",
            "bg-gradient-to-t from-black/90 via-black/30 to-transparent",
            "transition-opacity duration-200",
            hovered ? "opacity-100" : "opacity-0",
          ].join(" ")}
        >
          <p className="font-['Anton'] text-white text-lg uppercase tracking-widest leading-none">
            {image.name}
          </p>
          <p className="font-['Inter'] text-[#FFD600] text-sm mt-1 leading-snug">
            &ldquo;{image.quote}&rdquo;
          </p>
        </div>

        <div
          className={[
            "absolute top-3 right-3",
            "transition-opacity duration-200",
            hovered ? "opacity-100" : "opacity-0",
          ].join(" ")}
        >
          <div className="bg-[#FFD600] rounded-full p-1">
            <Icons.Zap size={14} className="text-[#111111]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function MemberGallery({ gallery_images }) {
  const images =
    Array.isArray(gallery_images) && gallery_images.length > 0
      ? gallery_images
      : DEFAULT_IMAGES;

  return (
    <section
      id="gallery"
      className="w-full bg-[#111111] py-16 md:py-24"
    >
      <div className="max-w-screen-xl mx-auto px-6 md:px-10">
        <div className="mb-10 md:mb-14">
          <div className="flex items-center gap-4 mb-3">
            <Icons.Camera size={22} className="text-[#FFD600]" />
            <span className="font-['Inter'] text-[#FFD600] text-xs uppercase tracking-[0.3em] font-semibold">
              Member Transformations
            </span>
          </div>

          <h2 className="font-['Anton'] text-white text-5xl md:text-7xl uppercase tracking-tight leading-none">
            THE FORGE
            <br />
            <span className="text-[#FFD600]">GALLERY</span>
          </h2>

          <div className="mt-4 flex items-center gap-0">
            <div className="h-[5px] w-24 bg-[#FFD600]" />
            <div className="h-[5px] w-8 bg-[#444444]" />
          </div>

          <p className="font-['Inter'] text-[#888888] text-base md:text-lg mt-5 max-w-xl leading-relaxed">
            Real athletes. Real results. Every face in this grid put in the
            work — no shortcuts, no filters, just iron and grit.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {images.map((image, index) => (
            <GalleryTile key={image.id ?? index} image={image} index={index} />
          ))}
        </div>

        <div className="mt-10 md:mt-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-[#222222] pt-8">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-[#FFD600] animate-pulse" />
            <span className="font-['Inter'] text-[#555555] text-sm uppercase tracking-widest">
              {images.length} Members Featured
            </span>
          </div>

          <div className="flex items-center gap-2 group cursor-pointer">
            <span className="font-['Anton'] text-[#FFD600] text-sm uppercase tracking-widest group-hover:text-white transition-colors duration-150">
              Submit Your Story
            </span>
            <Icons.ArrowRight
              size={16}
              className="text-[#FFD600] group-hover:text-white group-hover:translate-x-1 transition-all duration-150"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default MemberGallery;
