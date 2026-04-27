import { useState } from "react";
import * as Icons from "lucide-react";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const defaultSchedule = [
  { time: "05:30 AM", type: "Olympic Lifting", coach: "Marcus R.", day: "Mon" },
  { time: "06:30 AM", type: "CrossFit WOD", coach: "Sara T.", day: "Mon" },
  { time: "09:00 AM", type: "Open Gym", coach: "Self-led", day: "Mon" },
  { time: "12:00 PM", type: "Barbell Club", coach: "Jake L.", day: "Mon" },
  { time: "05:30 PM", type: "CrossFit WOD", coach: "Marcus R.", day: "Mon" },
  { time: "06:30 PM", type: "Endurance", coach: "Amy K.", day: "Mon" },
  { time: "05:30 AM", type: "CrossFit WOD", coach: "Jake L.", day: "Tue" },
  { time: "07:00 AM", type: "Mobility & Recovery", coach: "Amy K.", day: "Tue" },
  { time: "12:00 PM", type: "CrossFit WOD", coach: "Sara T.", day: "Tue" },
  { time: "05:30 PM", type: "Olympic Lifting", coach: "Marcus R.", day: "Tue" },
  { time: "06:30 PM", type: "CrossFit WOD", coach: "Jake L.", day: "Tue" },
  { time: "06:00 AM", type: "CrossFit WOD", coach: "Amy K.", day: "Wed" },
  { time: "09:00 AM", type: "Open Gym", coach: "Self-led", day: "Wed" },
  { time: "12:00 PM", type: "Barbell Club", coach: "Marcus R.", day: "Wed" },
  { time: "05:00 PM", type: "CrossFit WOD", coach: "Sara T.", day: "Wed" },
  { time: "06:00 PM", type: "Endurance", coach: "Jake L.", day: "Wed" },
  { time: "05:30 AM", type: "Olympic Lifting", coach: "Marcus R.", day: "Thu" },
  { time: "06:30 AM", type: "CrossFit WOD", coach: "Amy K.", day: "Thu" },
  { time: "12:00 PM", type: "CrossFit WOD", coach: "Jake L.", day: "Thu" },
  { time: "05:30 PM", type: "Barbell Club", coach: "Sara T.", day: "Thu" },
  { time: "06:30 PM", type: "CrossFit WOD", coach: "Marcus R.", day: "Thu" },
  { time: "06:00 AM", type: "CrossFit WOD", coach: "Sara T.", day: "Fri" },
  { time: "09:00 AM", type: "Open Gym", coach: "Self-led", day: "Fri" },
  { time: "12:00 PM", type: "Olympic Lifting", coach: "Marcus R.", day: "Fri" },
  { time: "05:00 PM", type: "CrossFit WOD", coach: "Jake L.", day: "Fri" },
  { time: "07:00 AM", type: "Partner WOD", coach: "Amy K.", day: "Sat" },
  { time: "09:00 AM", type: "CrossFit WOD", coach: "Marcus R.", day: "Sat" },
  { time: "10:30 AM", type: "Barbell Club", coach: "Jake L.", day: "Sat" },
  { time: "08:00 AM", type: "Open Gym", coach: "Self-led", day: "Sun" },
  { time: "10:00 AM", type: "Recovery & Stretch", coach: "Amy K.", day: "Sun" },
];

const CLASS_TYPE_COLORS = {
  "CrossFit WOD": "text-[#FFD600]",
  "Olympic Lifting": "text-white",
  "Barbell Club": "text-zinc-300",
  "Endurance": "text-zinc-400",
  "Open Gym": "text-zinc-400",
  "Mobility & Recovery": "text-zinc-300",
  "Partner WOD": "text-[#FFD600]",
  "Recovery & Stretch": "text-zinc-400",
};

export default function ClassSchedulePricing({
  schedule = defaultSchedule,
  drop_in_price = 30,
  monthly_price = 149,
  book_dropin_action,
}) {
  const todayIndex = new Date().getDay();
  const todayAbbr = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][todayIndex];
  const [selectedDay, setSelectedDay] = useState(todayAbbr);
  const [bookingState, setBookingState] = useState("idle");
  const [selectedClass, setSelectedClass] = useState(null);

  const filteredClasses = schedule.filter((c) => c.day === selectedDay);

  function handleBookDropIn(cls) {
    if (book_dropin_action) {
      book_dropin_action(cls);
      return;
    }
    setSelectedClass(cls);
    setBookingState("loading");
    setTimeout(() => {
      setBookingState("success");
      setTimeout(() => {
        setBookingState("idle");
        setSelectedClass(null);
      }, 2500);
    }, 1200);
  }

  function handlePricingBook() {
    if (book_dropin_action) {
      book_dropin_action(null);
      return;
    }
    setBookingState("loading");
    setTimeout(() => {
      setBookingState("success");
      setTimeout(() => setBookingState("idle"), 2500);
    }, 1200);
  }

  const ClockIcon = Icons.Clock;
  const UserIcon = Icons.User;
  const CheckCircleIcon = Icons.CheckCircle;
  const ZapIcon = Icons.Zap;
  const TrendingUpIcon = Icons.TrendingUp;
  const CalendarIcon = Icons.Calendar;
  const StarIcon = Icons.Star;

  return (
    <section
      id="schedule"
      className="relative w-full bg-[#111111] py-20 px-4 overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        aria-hidden="true"
        style={{}}
      >
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(255,255,255,0.5)_2px,rgba(255,255,255,0.5)_3px)] bg-[length:100%_60px]" />
        <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent,transparent_2px,rgba(255,255,255,0.5)_2px,rgba(255,255,255,0.5)_3px)] bg-[length:60px_100%]" />
      </div>

      <div className="relative max-w-screen-xl mx-auto">
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="block w-10 h-[3px] bg-[#FFD600]" />
            <span className="font-inter text-[#FFD600] text-xs tracking-[0.25em] uppercase font-semibold">
              Schedule & Pricing
            </span>
          </div>
          <h2
            className="font-anton text-white uppercase leading-none"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", letterSpacing: "-0.01em" }}
          >
            TRAIN ON{" "}
            <span className="text-[#FFD600]">YOUR TERMS</span>
          </h2>
          <p className="mt-4 font-inter text-zinc-400 text-base max-w-xl leading-relaxed">
            Every class. Every time slot. Every coach. No guesswork&mdash;just show up
            and grind.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8">
          <div className="border-2 border-zinc-700 rounded-3xl overflow-hidden bg-zinc-900/60 shadow-2xl shadow-black/60">
            <div className="px-6 pt-6 pb-4 border-b-2 border-zinc-700">
              <div className="flex items-center gap-2 mb-5">
                <CalendarIcon size={18} className="text-[#FFD600]" />
                <span className="font-inter text-white font-bold text-sm uppercase tracking-widest">
                  Weekly Schedule
                </span>
              </div>
              <div className="flex gap-2 flex-wrap">
                {DAYS.map((day) => (
                  <button
                    key={day}
                    onClick={() => setSelectedDay(day)}
                    aria-label={`View ${day} schedule`}
                    aria-pressed={selectedDay === day}
                    className={[
                      "font-inter text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full border-2 transition-all duration-200",
                      selectedDay === day
                        ? "bg-[#FFD600] border-[#FFD600] text-black shadow-lg shadow-yellow-500/20"
                        : day === todayAbbr
                        ? "bg-transparent border-zinc-500 text-zinc-300 hover:border-[#FFD600] hover:text-[#FFD600]"
                        : "bg-transparent border-zinc-700 text-zinc-500 hover:border-zinc-500 hover:text-zinc-300",
                    ].join(" ")}
                  >
                    {day}
                    {day === todayAbbr && (
                      <span className="ml-1.5 inline-block w-1.5 h-1.5 rounded-full bg-[#FFD600] align-middle" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              {filteredClasses.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 px-6 text-zinc-600">
                  <ZapIcon size={32} className="mb-3 opacity-40" />
                  <p className="font-inter text-sm">No classes scheduled for this day.</p>
                </div>
              ) : (
                <table className="w-full min-w-[480px]">
                  <thead>
                    <tr className="bg-zinc-800/80">
                      <th className="px-6 py-3 text-left font-inter text-xs font-bold uppercase tracking-[0.15em] text-zinc-400">
                        Time
                      </th>
                      <th className="px-6 py-3 text-left font-inter text-xs font-bold uppercase tracking-[0.15em] text-zinc-400">
                        Class
                      </th>
                      <th className="px-6 py-3 text-left font-inter text-xs font-bold uppercase tracking-[0.15em] text-zinc-400">
                        Coach
                      </th>
                      <th className="px-6 py-3 text-right font-inter text-xs font-bold uppercase tracking-[0.15em] text-zinc-400">
                        Drop-In
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredClasses.map((cls, idx) => {
                      const isSelected =
                        selectedClass?.time === cls.time &&
                        selectedClass?.type === cls.type;
                      return (
                        <tr
                          key={`${cls.day}-${cls.time}-${idx}`}
                          className={[
                            "border-t border-zinc-800 transition-colors duration-150",
                            idx % 2 === 0
                              ? "bg-transparent"
                              : "bg-zinc-800/20",
                            "hover:bg-zinc-800/50",
                          ].join(" ")}
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <ClockIcon size={13} className="text-zinc-500 shrink-0" />
                              <span className="font-inter text-sm font-semibold text-white tabular-nums">
                                {cls.time}
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`font-inter text-sm font-bold ${
                                CLASS_TYPE_COLORS[cls.type] || "text-zinc-300"
                              }`}
                            >
                              {cls.type}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <UserIcon size={13} className="text-zinc-600 shrink-0" />
                              <span className="font-inter text-sm text-zinc-400">
                                {cls.coach}
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button
                              onClick={() => handleBookDropIn(cls)}
                              aria-label={`Book drop-in for ${cls.type} at ${cls.time}`}
                              disabled={bookingState === "loading"}
                              className={[
                                "font-inter text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full border-2 transition-all duration-200 min-w-[90px]",
                                isSelected && bookingState === "success"
                                  ? "bg-green-500 border-green-500 text-white"
                                  : isSelected && bookingState === "loading"
                                  ? "bg-zinc-700 border-zinc-600 text-zinc-400 cursor-not-allowed"
                                  : "bg-transparent border-[#FFD600] text-[#FFD600] hover:bg-[#FFD600] hover:text-black",
                              ].join(" ")}
                            >
                              {isSelected && bookingState === "loading" ? (
                                <span className="flex items-center justify-center gap-1.5">
                                  <svg className="animate-spin h-3 w-3" viewBox="0 0 24 24" fill="none">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                  </svg>
                                  Hold...
                                </span>
                              ) : isSelected && bookingState === "success" ? (
                                <span className="flex items-center justify-center gap-1">
                                  <CheckCircleIcon size={12} />
                                  Booked!
                                </span>
                              ) : (
                                "Book"
                              )}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>

            <div className="px-6 py-4 border-t-2 border-zinc-800 bg-zinc-800/40">
              <p className="font-inter text-xs text-zinc-500">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#FFD600] mr-2 align-middle" />
                Today&apos;s classes are highlighted. All classes include equipment and coaching.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="border-2 border-[#FFD600] rounded-3xl overflow-hidden bg-[#111111] shadow-[6px_6px_0px_0px_#FFD600] relative">
              <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
                <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,rgba(255,214,0,0.8)_0px,rgba(255,214,0,0.8)_1px,transparent_1px,transparent_8px)]" />
              </div>
              <div className="relative px-8 pt-8 pb-6">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-inter text-xs font-bold uppercase tracking-[0.2em] text-[#FFD600]">
                    Drop-In
                  </span>
                  <ZapIcon size={16} className="text-[#FFD600]" />
                </div>
                <div className="flex items-end gap-1 mt-2 mb-4">
                  <span className="font-anton text-white leading-none" style={{ fontSize: "3.5rem" }}>
                    ${drop_in_price}
                  </span>
                  <span className="font-inter text-zinc-400 text-sm mb-2">/session</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {[
                    "Any class, any day",
                    "Full equipment access",
                    "Coached session included",
                    "No commitment required",
                  ].map((feat) => (
                    <li key={feat} className="flex items-center gap-2.5">
                      <CheckCircleIcon size={14} className="text-[#FFD600] shrink-0" />
                      <span className="font-inter text-sm text-zinc-300">{feat}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={handlePricingBook}
                  disabled={bookingState === "loading"}
                  aria-label="Book a drop-in class"
                  className="w-full bg-[#FFD600] hover:bg-yellow-300 active:scale-[0.97] text-black font-inter font-bold text-sm uppercase tracking-[0.15em] py-4 rounded-full transition-all duration-200 shadow-lg shadow-yellow-500/20 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {bookingState === "loading" && !selectedClass ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Processing...
                    </span>
                  ) : bookingState === "success" && !selectedClass ? (
                    <span className="flex items-center justify-center gap-2">
                      <CheckCircleIcon size={16} />
                      You&apos;re In!
                    </span>
                  ) : (
                    "Book Drop-In Now"
                  )}
                </button>
              </div>
            </div>

            <div className="border-2 border-zinc-700 rounded-3xl overflow-hidden bg-zinc-900/60 shadow-2xl shadow-black/60 relative">
              <div className="absolute inset-0 opacity-[0.025] pointer-events-none">
                <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.8)_0px,rgba(255,255,255,0.8)_1px,transparent_1px,transparent_12px)]" />
              </div>
              <div className="relative px-8 pt-8 pb-6">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-inter text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
                    Monthly Unlimited
                  </span>
                  <TrendingUpIcon size={16} className="text-zinc-400" />
                </div>
                <div className="flex items-end gap-1 mt-2 mb-1">
                  <span className="font-anton text-white leading-none" style={{ fontSize: "3.5rem" }}>
                    ${monthly_price}
                  </span>
                  <span className="font-inter text-zinc-400 text-sm mb-2">/month</span>
                </div>
                <p className="font-inter text-xs text-zinc-500 mb-4">
                  That&apos;s just ${(monthly_price / 30).toFixed(2)}/day. Cancel anytime.
                </p>
                <ul className="space-y-2 mb-6">
                  {[
                    "Unlimited classes",
                    "Priority booking",
                    "Member community access",
                    "Progress tracking & app",
                    "Free guest pass monthly",
                  ].map((feat) => (
                    <li key={feat} className="flex items-center gap-2.5">
                      <CheckCircleIcon size={14} className="text-zinc-400 shrink-0" />
                      <span className="font-inter text-sm text-zinc-300">{feat}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex items-center gap-2 p-3 rounded-2xl bg-zinc-800/60 border border-zinc-700 mb-5">
                  <StarIcon size={14} className="text-[#FFD600]" />
                  <span className="font-inter text-xs text-zinc-400">
                    Most popular &mdash; join <span className="text-white font-semibold">340+</span> active members
                  </span>
                </div>
                <button
                  aria-label="Start your monthly membership"
                  className="w-full bg-transparent hover:bg-zinc-800 active:scale-[0.97] text-white border-2 border-zinc-600 hover:border-zinc-400 font-inter font-bold text-sm uppercase tracking-[0.15em] py-4 rounded-full transition-all duration-200"
                >
                  Start Membership
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}