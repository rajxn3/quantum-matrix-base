import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: 'easeOut',
    },
  },
};

function CoachCard({ coach }) {
  const ShieldIcon = Icons.ShieldCheck || Icons.HelpCircle;
  const AwardIcon = Icons.Award || Icons.HelpCircle;

  return (
    <motion.article
      variants={cardVariants}
      className="flex flex-col bg-[#111111] border-b-4 border-[#FFD600] group cursor-default"
    >
      <div className="relative overflow-hidden w-full aspect-square">
        <img
          src={coach.image}
          alt={coach.name}
          onError={(e) => {
            e.currentTarget.src = 'https://placehold.co/600x600/1a1a1a/444444?text=COACH';
          }}
          className="w-full h-full object-cover grayscale contrast-110 z-0 transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-transparent to-transparent z-10" />
      </div>

      <div className="p-6 flex flex-col gap-3 flex-1">
        <h3 className="font-anton text-white text-2xl tracking-widest uppercase leading-tight">
          {coach.name}
        </h3>

        <div className="flex flex-wrap gap-2">
          {coach.certifications.map((cert, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1 text-[#FFD600] text-[10px] font-inter font-semibold uppercase tracking-[0.15em] border border-[#FFD600]/30 px-2 py-1"
            >
              <ShieldIcon size={10} className="shrink-0" />
              {cert}
            </span>
          ))}
        </div>

        {coach.specialties && coach.specialties.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {coach.specialties.map((spec, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1 text-[#FFD600]/70 text-[10px] font-inter font-medium uppercase tracking-[0.12em]"
              >
                <AwardIcon size={10} className="shrink-0" />
                {spec}
              </span>
            ))}
          </div>
        )}

        <p className="text-zinc-400 text-sm font-inter leading-snug line-clamp-2 mt-1">
          {coach.bio}
        </p>
      </div>
    </motion.article>
  );
}

function CoachProfiles({ coaches }) {
  const safeCoaches = Array.isArray(coaches) && coaches.length > 0 ? coaches : [];

  return (
    <section
      id="coaches"
      className="w-full bg-[#1a1a1a] py-20 px-6 md:px-10 lg:px-16"
    >
      <div className="max-w-screen-xl mx-auto">
        <div className="mb-12">
          <span className="block text-[#FFD600] font-inter text-xs font-semibold uppercase tracking-[0.25em] mb-3">
            Meet The Team
          </span>
          <h2 className="font-anton text-white text-5xl md:text-6xl uppercase tracking-widest leading-none">
            HEAD COACHES
          </h2>
          <div className="mt-4 w-16 h-1 bg-[#FFD600]" />
        </div>

        {safeCoaches.length === 0 ? (
          <div className="flex items-center justify-center py-24 border border-zinc-800">
            <p className="text-zinc-500 font-inter text-sm uppercase tracking-widest">
              No coaches available.
            </p>
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-10"
          >
            {safeCoaches.map((coach) => (
              <CoachCard key={coach.id} coach={coach} />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default CoachProfiles;
