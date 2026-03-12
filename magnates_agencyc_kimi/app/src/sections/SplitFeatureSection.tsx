import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, MessageSquare, Users, Route, BarChart3 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface FloatingUIProps {
  type: 'phone' | 'chat' | 'crm' | 'routing' | 'analytics';
  position: { left: string; top: string };
  rotation: number;
}

interface SplitFeatureSectionProps {
  id: string;
  zIndex: number;
  imagePosition: 'left' | 'right';
  imageSrc: string;
  headline: string;
  body: string;
  ctaText: string;
  floatingUI: FloatingUIProps;
}

const uiConfigs = {
  phone: {
    icon: MessageSquare,
    title: 'AI Assistant',
    messages: [
      { text: 'Hi! Sorry we missed your call. How can we help today?', isAI: true },
      { text: 'I need to book an appointment', isAI: false },
      { text: 'Great! What time works best for you?', isAI: true },
    ],
  },
  chat: {
    icon: MessageSquare,
    title: 'Website Chat',
    messages: [
      { text: 'Hello! Looking for a quote?', isAI: true },
      { text: 'Yes, please!', isAI: false },
      { text: 'I\'ll get you connected now.', isAI: true },
    ],
  },
  crm: {
    icon: Users,
    title: 'CRM Update',
    messages: [
      { text: 'New lead: John Smith', isAI: true },
      { text: 'Status: Qualified', isAI: true },
      { text: 'Next: Follow-up scheduled', isAI: true },
    ],
  },
  routing: {
    icon: Route,
    title: 'Smart Routing',
    messages: [
      { text: 'Lead from: Downtown', isAI: true },
      { text: 'Service: Consultation', isAI: true },
      { text: 'Routed to: Team A', isAI: true },
    ],
  },
  analytics: {
    icon: BarChart3,
    title: 'Analytics',
    messages: [
      { text: 'Response rate: 98%', isAI: true },
      { text: 'Bookings: +42%', isAI: true },
      { text: 'Avg response: 1.2 min', isAI: true },
    ],
  },
};

export default function SplitFeatureSection({
  id,
  zIndex,
  imagePosition,
  imageSrc,
  headline,
  body,
  ctaText,
  floatingUI,
}: SplitFeatureSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const uiCardRef = useRef<HTMLDivElement>(null);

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

      const imageFromX = imagePosition === 'left' ? '-60vw' : '60vw';
      const textFromX = imagePosition === 'left' ? '40vw' : '-40vw';
      const imageExitX = imagePosition === 'left' ? '-20vw' : '20vw';
      const textExitX = imagePosition === 'left' ? '18vw' : '-18vw';

      // Image entrance (0-30%)
      scrollTl.fromTo(
        imageRef.current,
        { x: imageFromX, opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      // Text entrance (0-30%)
      scrollTl.fromTo(
        textRef.current,
        { x: textFromX, opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      // UI card entrance (0-30%)
      scrollTl.fromTo(
        uiCardRef.current,
        { y: '80vh', rotation: floatingUI.rotation - 10, opacity: 0 },
        { y: 0, rotation: floatingUI.rotation, opacity: 1, ease: 'none' },
        0.05
      );

      // SETTLE (30-70%): Hold

      // EXIT (70-100%)
      scrollTl.fromTo(
        imageRef.current,
        { x: 0, opacity: 1 },
        { x: imageExitX, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        textRef.current,
        { x: 0, opacity: 1 },
        { x: textExitX, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        uiCardRef.current,
        { y: 0, opacity: 1 },
        { y: '-24vh', opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [imagePosition, floatingUI.rotation]);

  const uiConfig = uiConfigs[floatingUI.type];
  const UIIcon = uiConfig.icon;

  return (
    <section
      ref={sectionRef}
      id={id}
      className="section-pinned"
      style={{ zIndex, background: '#07080B' }}
    >
      {/* Image Panel */}
      <div
        ref={imageRef}
        className="absolute top-0 h-full w-1/2"
        style={{ [imagePosition]: 0 }}
      >
        <img
          src={imageSrc}
          alt={headline}
          className="w-full h-full object-cover"
          style={{ filter: 'saturate(0.6)' }}
        />
        {/* Gradient overlay for smooth transition */}
        <div
          className="absolute inset-0"
          style={{
            background:
              imagePosition === 'left'
                ? 'linear-gradient(to right, transparent 70%, #07080B 100%)'
                : 'linear-gradient(to left, transparent 70%, #07080B 100%)',
          }}
        />
      </div>

      {/* Text Panel */}
      <div
        ref={textRef}
        className="absolute top-0 h-full w-1/2 flex items-center"
        style={{ [imagePosition === 'left' ? 'right' : 'left']: 0 }}
      >
        <div
          className={`px-6 lg:px-[4vw] max-w-xl ${
            imagePosition === 'right' ? 'ml-auto mr-[4vw]' : 'ml-[4vw]'
          }`}
        >
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F4F6FF] mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            {headline}
          </h2>
          <p className="text-lg text-[#A7B0C8] mb-6 leading-relaxed">
            {body}
          </p>
          <button
            onClick={() => {
              const el = document.getElementById('section-contact');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-[#4F46E5] hover:text-[#6366F1] transition-colors font-medium"
          >
            {ctaText}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Floating UI Card */}
      <div
        ref={uiCardRef}
        className="absolute glass-card p-4 lg:p-5 w-[280px] lg:w-[320px]"
        style={{
          left: floatingUI.position.left,
          top: floatingUI.position.top,
          transform: `translate(-50%, -50%) rotate(${floatingUI.rotation}deg)`,
        }}
      >
        {/* Header */}
        <div className="flex items-center gap-3 mb-4 pb-3 border-b border-white/10">
          <div className="w-8 h-8 rounded-full bg-[#4F46E5]/20 flex items-center justify-center">
            <UIIcon className="w-4 h-4 text-[#4F46E5]" />
          </div>
          <span className="text-sm font-medium text-[#F4F6FF]">{uiConfig.title}</span>
        </div>

        {/* Messages */}
        <div className="space-y-3">
          {uiConfig.messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.isAI ? 'justify-start' : 'justify-end'}`}
            >
              <div
                className={`max-w-[85%] px-3 py-2 rounded-xl text-sm ${
                  msg.isAI
                    ? 'bg-[#4F46E5]/20 text-[#F4F6FF] rounded-tl-sm'
                    : 'bg-white/10 text-[#F4F6FF] rounded-tr-sm'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
