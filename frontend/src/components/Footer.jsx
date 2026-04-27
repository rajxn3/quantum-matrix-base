import * as Icons from "lucide-react";

function Footer({ address, map_link, open_hours, parking_info }) {
  const resolvedAddress = address || "1847 Industrial Blvd, Unit 4, Brooklyn, NY 11207";
  const resolvedMapLink = map_link || "https://maps.google.com";
  const resolvedOpenHours = open_hours || "Open 24 / 7";
  const resolvedParkingInfo = parking_info || "FREE PARKING";

  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#1a1a1a] border-t-[6px] border-[#FFD600]">
      <div className="max-w-screen-xl mx-auto px-8 md:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 items-start">

          <div className="flex flex-col gap-4">
            <span className="font-anton text-white text-3xl tracking-widest uppercase leading-none">
              FORGE
              <span className="text-[#FFD600]">GYM</span>
              LABS
            </span>
            <div className="flex items-center gap-2 mt-1">
              <Icons.Clock className="text-[#FFD600] shrink-0" size={18} strokeWidth={2.5} />
              <span className="text-white/60 text-xs font-inter uppercase tracking-widest">
                Always Open
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-start gap-2">
              <Icons.MapPin className="text-[#FFD600] shrink-0 mt-0.5" size={16} strokeWidth={2.5} />
              <address className="not-italic text-white/80 text-sm font-inter leading-relaxed">
                {resolvedAddress}
              </address>
            </div>
            <a
              href={resolvedMapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 w-fit mt-1 px-4 py-1.5 border-2 border-[#FFD600] text-[#FFD600] text-xs font-inter font-bold uppercase tracking-widest rounded-full transition-all duration-200 hover:bg-[#FFD600] hover:text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#FFD600] focus:ring-offset-2 focus:ring-offset-[#1a1a1a]"
              aria-label="Open location in Google Maps"
            >
              <Icons.Navigation size={12} strokeWidth={3} />
              Map
            </a>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-baseline gap-2">
              <Icons.Zap className="text-[#FFD600] shrink-0" size={18} strokeWidth={2.5} />
              <span className="text-white font-anton text-2xl tracking-widest uppercase leading-none">
                {resolvedOpenHours}
              </span>
            </div>
            <span
              className="inline-flex items-center gap-1.5 w-fit mt-1 px-4 py-1.5 bg-[#FFD600] text-[#111111] text-xs font-inter font-black uppercase tracking-widest rounded-full"
              aria-label="Parking information"
            >
              <Icons.Car size={12} strokeWidth={3} />
              {resolvedParkingInfo}
            </span>
          </div>

        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-screen-xl mx-auto px-8 md:px-12 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs font-inter tracking-wide">
            &copy; {currentYear} ForgeGymLabs. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#terms"
              className="text-white/40 text-xs font-inter tracking-wide uppercase hover:text-[#FFD600] transition-colors duration-150 focus:outline-none focus:text-[#FFD600]"
            >
              Terms
            </a>
            <a
              href="#privacy"
              className="text-white/40 text-xs font-inter tracking-wide uppercase hover:text-[#FFD600] transition-colors duration-150 focus:outline-none focus:text-[#FFD600]"
            >
              Privacy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
