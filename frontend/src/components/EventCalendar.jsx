import { useState } from 'react';
import * as Icons from 'lucide-react';

function EventCalendar({ events = [] }) {
  const [rsvpStates, setRsvpStates] = useState({});

  function handleRsvp(eventId) {
    setRsvpStates((prev) => ({
      ...prev,
      [eventId]: prev[eventId] === 'confirmed' ? 'idle' : 'confirmed',
    }));
  }

  return (
    <section id="events" className="bg-[#111111] py-24 px-6 md:px-12 lg:px-20">
      <div className="max-w-screen-xl mx-auto">
        <div className="mb-14">
          <p className="font-inter text-xs tracking-[0.3em] text-[#FFD600] uppercase mb-3">
            Community
          </p>
          <h2
            className="font-anton text-5xl md:text-6xl lg:text-7xl uppercase text-white leading-none tracking-tight"
          >
            Upcoming Events
          </h2>
          <div className="mt-5 h-[3px] w-20 bg-[#FFD600]" />
        </div>

        {events.length === 0 ? (
          <div className="border-2 border-[#222222] rounded-none p-12 text-center">
            <Icons.CalendarX className="text-[#FFD600] mx-auto mb-4" size={40} />
            <p className="font-inter text-white/50 text-sm uppercase tracking-widest">
              No upcoming events scheduled
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {events.map((event) => {
              const confirmed = rsvpStates[event.id] === 'confirmed';
              return (
                <div
                  key={event.id}
                  className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-none shadow-[4px_4px_0px_0px_#000000] flex flex-col md:flex-row md:items-center gap-6 p-6 md:p-8 transition-all duration-200 hover:border-[#FFD600] hover:shadow-[6px_6px_0px_0px_#FFD600] group"
                >
                  <div className="flex-shrink-0">
                    <div className="bg-[#FFD600] text-[#111111] font-anton uppercase text-center px-5 py-4 min-w-[80px] shadow-[2px_2px_0px_0px_#000000] leading-none">
                      <span className="block text-2xl tracking-tight">
                        {event.day}
                      </span>
                      <span className="block text-xs tracking-[0.2em] mt-1">
                        {event.month}
                      </span>
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-anton text-xl md:text-2xl uppercase text-white tracking-wide leading-tight mb-2 group-hover:text-[#FFD600] transition-colors duration-200">
                      {event.title}
                    </h3>
                    <p className="font-inter text-white/60 text-sm leading-relaxed mb-3">
                      {event.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-4">
                      <span className="flex items-center gap-1.5 text-[#FFD600] font-inter text-xs tracking-widest uppercase">
                        <Icons.MapPin size={13} className="flex-shrink-0" />
                        {event.location}
                      </span>
                      <span className="flex items-center gap-1.5 text-white/40 font-inter text-xs tracking-widest uppercase">
                        <Icons.Clock size={13} className="flex-shrink-0" />
                        {event.time}
                      </span>
                      {event.spots !== undefined && (
                        <span className="flex items-center gap-1.5 text-white/40 font-inter text-xs tracking-widest uppercase">
                          <Icons.Users size={13} className="flex-shrink-0" />
                          {event.spots} spots left
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex-shrink-0">
                    <button
                      onClick={() => handleRsvp(event.id)}
                      aria-label={confirmed ? `Cancel RSVP for ${event.title}` : `RSVP for ${event.title}`}
                      className={
                        confirmed
                          ? 'bg-[#FFD600] text-[#111111] border-2 border-[#FFD600] font-anton uppercase tracking-widest text-sm px-8 py-3 flex items-center gap-2 shadow-[3px_3px_0px_0px_#000000] transition-all duration-150 active:scale-95'
                          : 'bg-transparent text-[#FFD600] border-2 border-[#FFD600] font-anton uppercase tracking-widest text-sm px-8 py-3 flex items-center gap-2 hover:bg-[#FFD600] hover:text-[#111111] shadow-[3px_3px_0px_0px_#000000] hover:shadow-[3px_3px_0px_0px_#FFD600] transition-all duration-150 active:scale-95'
                      }
                    >
                      {confirmed ? (
                        <>
                          <Icons.Check size={14} />
                          Confirmed
                        </>
                      ) : (
                        <>
                          <Icons.Zap size={14} />
                          RSVP
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default EventCalendar;
