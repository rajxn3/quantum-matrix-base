import React, { useState, useEffect, useRef, Suspense } from 'react';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import WodTicker from '../components/WodTicker';
import ClassSchedulePricing from '../components/ClassSchedulePricing';
import Footer from '../components/Footer';

const CoachProfiles = React.lazy(() => import('../components/CoachProfiles'));
const EventCalendar = React.lazy(() => import('../components/EventCalendar'));
const MemberGallery = React.lazy(() => import('../components/MemberGallery'));
const FreeTrialForm = React.lazy(() => import('../components/FreeTrialForm'));

const HAZARD_SVG = `<svg xmlns='http://www.w3.org/2000/svg' width='80' height='80'><rect width='80' height='80' fill='%23111111'/><path d='M0 0 L80 80 M-10 70 L70 -10 M10 90 L90 10 M-20 60 L60 -20 M20 100 L100 20' stroke='%23FFD600' stroke-width='14' opacity='0.18'/></svg>`;

function HazardDivider() {
  return (
    <div
      className="w-full h-12 overflow-hidden border-y-4 border-[#FFD600]"
      aria-hidden="true"
    >
      <div
        className="w-full h-full"
        style={{
          backgroundImage: `url("data:image/svg+xml,${HAZARD_SVG}")`,
          backgroundRepeat: 'repeat-x',
          backgroundSize: '80px 48px',
        }}
      />
    </div>
  );
}

function SectionLoader() {
  return (
    <div className="w-full flex items-center justify-center py-24 bg-[#111111]">
      <div className="flex items-center gap-3">
        <svg className="animate-spin h-6 w-6 text-[#FFD600]" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
        <span className="font-inter text-[#FFD600] text-xs uppercase tracking-widest">Loading...</span>
      </div>
    </div>
  );
}

function generateCoaches() {
  const profiles = [
    {
      id: 'coach-1',
      name: 'MARCUS REID',
      certifications: ['CF-L3', 'USAW'],
      specialties: ['Olympic Lifting', 'Strength'],
      bio: 'Former collegiate athlete with 10 years coaching CrossFit. Specializes in Olympic weightlifting and progressive strength programming.',
      image: 'https://images.pexels.com/photos/16966307/pexels-photo-16966307.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940'  ,
    },
    {
      id: 'coach-2',
      name: 'SARA TORRES',
      certifications: ['CF-L2', 'CSCS'],
      specialties: ['Endurance', 'Nutrition'],
      bio: 'Competitive CrossFit athlete turned full-time coach. Combines sport science with real-world performance to drive measurable results.',
      image: 'https://images.pexels.com/photos/685532/pexels-photo-685532.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940'  ,
    },
    {
      id: 'coach-3',
      name: 'JAKE LANE',
      certifications: ['CF-L2', 'FMS'],
      specialties: ['Mobility', 'Barbell Club'],
      bio: 'Movement specialist with a background in physical therapy. Helps athletes move pain-free and perform at their peak potential.',
      image: 'https://images.pexels.com/photos/18187614/pexels-photo-18187614.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940'  ,
    },
  ];
  return profiles;
}

function generateEvents() {
  return [
    {
      id: 'evt-1',
      title: 'COMMUNITY THROWDOWN',
      description: 'Internal competition open to all members. Scale or Rx — everyone competes. 3 workouts, trophies, and post-event barbecue.',
      day: '14',
      month: 'FEB',
      time: '9:00 AM – 2:00 PM',
      location: 'Forge Gym Labs, Chicago',
      spots: 32,
    },
    {
      id: 'evt-2',
      title: 'OPEN GYM ENDURANCE BLOCK',
      description: 'A 90-minute structured endurance session focused on rowing, running, and cycling intervals. Coach-led with performance tracking.',
      day: '21',
      month: 'FEB',
      time: '7:00 AM – 8:30 AM',
      location: 'Forge Gym Labs, Chicago',
      spots: 18,
    },
    {
      id: 'evt-3',
      title: 'BARBELL OLYMPIC CLINIC',
      description: 'Full-day clinic covering snatch and clean & jerk mechanics. Ideal for athletes looking to sharpen technique under expert eyes.',
      day: '01',
      month: 'MAR',
      time: '10:00 AM – 4:00 PM',
      location: 'Forge Gym Labs, Chicago',
      spots: 12,
    },
    {
      id: 'evt-4',
      title: 'FREE INTRO CLASS SATURDAY',
      description: 'Bring a friend. First-timers welcome. No experience required — just show up ready to move.',
      day: '08',
      month: 'MAR',
      time: '9:00 AM – 10:00 AM',
      location: 'Forge Gym Labs, Chicago',
      spots: 20,
    },
  ];
}

function generateGallery() {
  return [
    { id: 'g1', src: 'https://images.pexels.com/photos/35175500/pexels-photo-35175500.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', name: 'Marcus R.', quote: 'Lost 40lbs in 6 months.' },
    { id: 'g2', src: 'https://images.pexels.com/photos/13965342/pexels-photo-13965342.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', name: 'Serena K.', quote: 'Stronger than ever before.' },
    { id: 'g3', src: 'https://images.pexels.com/photos/29859452/pexels-photo-29859452.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', name: 'Derek T.', quote: 'PR every single week.' },
    { id: 'g4', src: 'https://images.pexels.com/photos/27433170/pexels-photo-27433170.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', name: 'Alicia M.', quote: 'Community keeps me coming.' },
    { id: 'g5', src: 'https://images.pexels.com/photos/32546039/pexels-photo-32546039.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', name: 'James H.', quote: 'Best decision of my life.' },
    { id: 'g6', src: 'https://images.pexels.com/photos/1552249/pexels-photo-1552249.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', name: 'Priya N.', quote: 'I found my power here.' },
    { id: 'g7', src: 'https://images.pexels.com/photos/2261477/pexels-photo-2261477.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', name: 'Cole B.', quote: 'Zero excuses. All results.' },
    { id: 'g8', src: 'https://images.pexels.com/photos/6504820/pexels-photo-6504820.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', name: 'Zoe W.', quote: 'Built different. Built here.' },
  ];
}

const WOD_TEXT = 'TODAY\'S WOD: 5 ROUNDS — 400m RUN · 15 KETTLEBELL SWINGS (24/16kg) · 10 PULL-UPS · 20 BOX JUMPS (24/20in) · REST 90s — SCALE AS NEEDED — LEAVE IT ALL ON THE FLOOR';

function TrialSection() {
  const TargetIcon = Icons?.['Target'] || Icons.HelpCircle;
  return (
    <section id="trial" className="relative w-full bg-[#0e0e0e] py-24 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        aria-hidden="true"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, #FFD600 0px, #FFD600 1px, transparent 1px, transparent 18px)`,
          backgroundSize: '26px 26px',
        }}
      />
      <div className="absolute top-0 left-0 w-full h-1 bg-[#FFD600]" aria-hidden="true" />
      <div className="relative max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="flex flex-col gap-8">
            <div className="flex items-center gap-3">
              <span className="block w-10 h-[3px] bg-[#FFD600]" />
              <span className="font-inter text-[#FFD600] text-xs tracking-[0.25em] uppercase font-semibold">Zero Risk</span>
            </div>
            <h2 className="font-anton text-white uppercase leading-none tracking-tight" style={{ fontSize: 'clamp(2.8rem, 7vw, 5rem)' }}>
              ONE WEEK.<br />
              <span className="text-[#FFD600]">ON US.</span>
            </h2>
            <p className="font-inter text-zinc-400 text-base md:text-lg leading-relaxed max-w-lg">
              Walk into any class, work with any coach, use every piece of equipment. No credit card, no contract, no catch. Just show up and train.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { icon: 'Calendar', label: '7 Full Days', desc: 'Attend unlimited classes' },
                { icon: 'Users', label: 'All Coaches', desc: 'Expert guidance included' },
                { icon: 'Shield', label: 'No Commitment', desc: 'Cancel anytime, zero cost' },
              ].map((item) => {
                const ItemIcon = Icons?.[item.icon] || Icons.HelpCircle;
                return (
                  <div key={item.label} className="flex flex-col gap-2 border border-zinc-800 rounded-2xl p-4 bg-zinc-900/40 hover:border-[#FFD600]/40 transition-colors duration-200">
                    <ItemIcon size={20} className="text-[#FFD600]" />
                    <span className="font-anton text-white text-base uppercase tracking-widest">{item.label}</span>
                    <span className="font-inter text-zinc-500 text-xs leading-relaxed">{item.desc}</span>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center gap-4 pt-2">
              <div className="flex -space-x-2">
                {['AB', 'KL', 'MR', 'ST', 'JD'].map((init) => (
                  <div key={init} className="w-9 h-9 rounded-full bg-[#222] border-2 border-[#FFD600] flex items-center justify-center">
                    <span className="font-inter text-[10px] font-bold text-[#FFD600]">{init}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col">
                <span className="font-inter text-white text-sm font-semibold">400+ athletes</span>
                <span className="font-inter text-zinc-500 text-xs">have already started</span>
              </div>
            </div>
          </div>
          <div>
            <Suspense fallback={<SectionLoader />}>
              <FreeTrialForm />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}

function LandingPage() {
  const [coaches] = useState(() => generateCoaches());
  const [events] = useState(() => generateEvents());
  const [gallery] = useState(() => generateGallery());
  const [headerVisible, setHeaderVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    function handleScroll() {
      const currentY = window.scrollY;
      if (currentY < 80) {
        setHeaderVisible(true);
      } else if (currentY > lastScrollY.current + 8) {
        setHeaderVisible(false);
      } else if (currentY < lastScrollY.current - 8) {
        setHeaderVisible(true);
      }
      lastScrollY.current = currentY;
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#111111] flex flex-col">
      <div
        className={`transition-transform duration-300 ${headerVisible ? 'translate-y-0' : '-translate-y-full'}`}
        style={{ position: 'sticky', top: 0, zIndex: 50 }}
      >
        <Header />
      </div>

      <main className="flex flex-col w-full">
        <div id="hero" className="pt-24">
          <HeroSection
            headline="Chicago's Top-Rated CrossFit Box — Start Your Free Week"
            hero_image_src="/assets/hero-gym.jpg"
            cta_text="Claim Your Free Week"
          />
        </div>

        <div id="wod">
          <WodTicker wod_text={WOD_TEXT} />
        </div>

        <div className="w-full max-w-[1200px] mx-auto px-0">
          <ClassSchedulePricing />
        </div>

        <HazardDivider />

        <Suspense fallback={<SectionLoader />}>
          <CoachProfiles coaches={coaches} />
        </Suspense>

        <HazardDivider />

        <Suspense fallback={<SectionLoader />}>
          <EventCalendar events={events} />
        </Suspense>

        <HazardDivider />

        <Suspense fallback={<SectionLoader />}>
          <MemberGallery gallery_images={gallery} />
        </Suspense>

        <HazardDivider />

        <TrialSection />
      </main>

      <Footer
        address="1847 N. Industrial Ave, Unit 12, Chicago, IL 60647"
        map_link="https://maps.google.com"
        open_hours="Mon–Fri 5AM–9PM · Sat–Sun 7AM–3PM"
        parking_info="FREE STREET PARKING"
      />
    </div>
  );
}

export default LandingPage;
