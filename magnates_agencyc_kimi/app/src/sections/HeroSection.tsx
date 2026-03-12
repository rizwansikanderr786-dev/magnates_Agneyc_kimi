import { useEffect, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Phone, Shield, Zap, Clock, CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const trustBadges = [
  { icon: Shield, text: 'Enterprise-Grade Security' },
  { icon: Zap, text: 'Setup in 48 Hours' },
  { icon: Clock, text: '24/7 AI Support' },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subheadlineRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);
  const trustRef = useRef<HTMLDivElement>(null);

  // Auto-play entrance animation on mount
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      // Orb entrance
      tl.fromTo(
        orbRef.current,
        { scale: 0.85, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.2 },
        0
      );

      // Headline lines entrance
      const headlineLines = headlineRef.current?.querySelectorAll('.headline-line');
      if (headlineLines) {
        tl.fromTo(
          headlineLines,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 },
          0.2
        );
      }

      // Subheadline entrance
      tl.fromTo(
        subheadlineRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 },
        0.5
      );

      // CTA entrance
      tl.fromTo(
        ctaRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        0.6
      );

      // Badges entrance
      tl.fromTo(
        badgesRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        0.7
      );

      // Trust badges entrance
      const trustItems = trustRef.current?.querySelectorAll('.trust-item');
      if (trustItems) {
        tl.fromTo(
          trustItems,
          { y: 15, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.1 },
          0.8
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Scroll-driven exit animation
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            gsap.set([orbRef.current, subheadlineRef.current, ctaRef.current, badgesRef.current, trustRef.current], {
              opacity: 1,
              y: 0,
              scale: 1,
            });
            const headlineLines = headlineRef.current?.querySelectorAll('.headline-line');
            if (headlineLines) {
              gsap.set(headlineLines, { opacity: 1, y: 0 });
            }
          },
        },
      });

      // EXIT (70-100%)
      scrollTl.fromTo(
        orbRef.current,
        { scale: 1, opacity: 1 },
        { scale: 0.65, opacity: 0, ease: 'power2.in' },
        0.7
      );

      const headlineLines = headlineRef.current?.querySelectorAll('.headline-line');
      if (headlineLines) {
        scrollTl.fromTo(
          headlineLines,
          { y: 0, opacity: 1 },
          { y: -180, opacity: 0, stagger: 0.02, ease: 'power2.in' },
          0.7
        );
      }

      scrollTl.fromTo(
        subheadlineRef.current,
        { y: 0, opacity: 1 },
        { y: -100, opacity: 0, ease: 'power2.in' },
        0.75
      );

      scrollTl.fromTo(
        ctaRef.current,
        { y: 0, opacity: 1 },
        { y: -80, opacity: 0, ease: 'power2.in' },
        0.8
      );

      scrollTl.fromTo(
        badgesRef.current,
        { y: 0, opacity: 1 },
        { y: -60, opacity: 0, ease: 'power2.in' },
        0.82
      );

      scrollTl.fromTo(
        trustRef.current,
        { y: 0, opacity: 1 },
        { y: -40, opacity: 0, ease: 'power2.in' },
        0.85
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="section-hero"
      className="section-pinned flex items-center justify-center"
      style={{ zIndex: 10, background: '#07080B' }}
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute w-[800px] h-[800px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(79, 70, 229, 0.4) 0%, transparent 70%)',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            filter: 'blur(60px)',
          }}
        />
      </div>

      {/* Orb */}
      <div
        ref={orbRef}
        className="absolute orb-gradient rounded-full"
        style={{
          width: 'min(65vh, 550px)',
          height: 'min(65vh, 550px)',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-16">
        {/* Urgency Badge */}
        <div ref={badgesRef} className="mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4F46E5]/20 border border-[#4F46E5]/30 text-sm text-[#4F46E5]">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Only 3 onboarding slots left this month
          </span>
        </div>

        {/* Headline */}
        <div ref={headlineRef} className="mb-6">
          <h1
            className="headline-line text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-[#F4F6FF] leading-[0.95]"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Never Miss a
          </h1>
          <h1
            className="headline-line text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[0.95] mt-2"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            <span className="text-gradient">Lead Again.</span>
          </h1>
        </div>

        {/* Subheadline */}
        <p
          ref={subheadlineRef}
          className="text-lg sm:text-xl text-[#A7B0C8] max-w-2xl mx-auto mb-8"
        >
          AI receptionists that answer calls, respond to inquiries, and book appointments 
          <span className="text-[#F4F6FF] font-medium"> 24/7</span>. 
          Transform your business with intelligent automation.
        </p>

        {/* CTAs */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <button
            onClick={() => scrollToSection('section-contact')}
            className="btn-primary flex items-center gap-2 text-base px-8 py-4"
          >
            Book Free Consultation
            <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href="tel:+15109481380"
            className="btn-secondary flex items-center gap-2 text-base px-8 py-4"
          >
            <Phone className="w-4 h-4" />
            Call (510) 948-1380
          </a>
        </div>

        {/* Trust Badges */}
        <div ref={trustRef} className="flex flex-wrap items-center justify-center gap-6 lg:gap-10">
          {trustBadges.map((badge, index) => (
            <div key={index} className="trust-item flex items-center gap-2 text-[#A7B0C8]">
              <badge.icon className="w-4 h-4 text-[#4F46E5]" />
              <span className="text-sm">{badge.text}</span>
            </div>
          ))}
          <div className="trust-item flex items-center gap-2 text-[#A7B0C8]">
            <CheckCircle className="w-4 h-4 text-green-400" />
            <span className="text-sm">Guaranteed Results</span>
          </div>
        </div>
      </div>
    </section>
  );
}
