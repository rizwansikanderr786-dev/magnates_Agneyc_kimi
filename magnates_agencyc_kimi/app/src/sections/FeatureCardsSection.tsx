import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, Filter, Calendar } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: Phone,
    title: '24/7 Call Answering',
    description: 'Routes, transcribes, and follows up without delay. Every call is handled instantly.',
  },
  {
    icon: Filter,
    title: 'Instant Qualification',
    description: 'Captures intent, budget, and timeline in seconds. Only qualified leads reach you.',
  },
  {
    icon: Calendar,
    title: 'Auto-Booking',
    description: 'Fills your calendar while you work. Appointments booked automatically.',
  },
];

export default function FeatureCardsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // Headline entrance (0-30%)
      scrollTl.fromTo(
        headlineRef.current,
        { x: '-40vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      // Cards entrance with stagger (0-30%)
      const cards = cardsRef.current?.querySelectorAll('.feature-card');
      if (cards) {
        cards.forEach((card, index) => {
          const startY = 60 + index * 10;
          scrollTl.fromTo(
            card,
            { y: `${startY}vh`, opacity: 0 },
            { y: 0, opacity: 1, ease: 'none' },
            index * 0.06
          );
        });
      }

      // SETTLE (30-70%): Hold position

      // EXIT (70-100%)
      scrollTl.fromTo(
        headlineRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      if (cards) {
        scrollTl.fromTo(
          cards,
          { y: 0, opacity: 1 },
          { y: '-18vh', opacity: 0, stagger: 0.02, ease: 'power2.in' },
          0.7
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="section-feature-cards"
      className="section-pinned"
      style={{ zIndex: 20, background: '#07080B' }}
    >
      {/* Diagonal light beam */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          background: 'linear-gradient(135deg, transparent 40%, rgba(79, 70, 229, 0.3) 50%, transparent 60%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-6 lg:px-[8vw]">
        {/* Headline */}
        <div ref={headlineRef} className="mb-12 lg:mb-16">
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F4F6FF] mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            A system that never sleeps.
          </h2>
          <p className="text-lg text-[#A7B0C8] max-w-xl">
            Calls, texts, and chats are handled instantly—so your team focuses on delivery.
          </p>
        </div>

        {/* Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-[3vw]"
        >
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card glass-card p-6 lg:p-8 hover:border-[#4F46E5]/30 transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-11 h-11 rounded-full bg-[#4F46E5]/20 flex items-center justify-center mb-6">
                <feature.icon className="w-5 h-5 text-[#4F46E5]" />
              </div>

              {/* Title */}
              <h3
                className="text-xl lg:text-2xl font-semibold text-[#F4F6FF] mb-3"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-[#A7B0C8] leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
