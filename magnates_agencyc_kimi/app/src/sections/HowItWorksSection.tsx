import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Settings, TrendingUp, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: '01',
    icon: Calendar,
    title: 'Book Your Free Consultation',
    description: 'Schedule a 15-minute call where we analyze your current workflow, identify automation opportunities, and design a custom AI solution for your business.',
    duration: '15 minutes',
    color: '#4F46E5',
  },
  {
    number: '02',
    icon: Settings,
    title: 'We Build & Deploy Your AI',
    description: 'Our team configures your AI receptionist, integrates it with your existing tools, and trains it on your business specifics. You review and approve everything.',
    duration: '48 hours',
    color: '#7C3AED',
  },
  {
    number: '03',
    icon: TrendingUp,
    title: 'Watch Your Leads Multiply',
    description: 'Your AI goes live and starts capturing leads 24/7. You get detailed analytics, ongoing optimization, and support to ensure maximum ROI.',
    duration: 'Ongoing',
    color: '#EC4899',
  },
];

export default function HowItWorksSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Headline animation
      gsap.fromTo(
        headlineRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: headlineRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Steps animation
      const stepItems = stepsRef.current?.querySelectorAll('.step-item');
      if (stepItems) {
        gsap.fromTo(
          stepItems,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.2,
            scrollTrigger: {
              trigger: stepsRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // CTA animation
      gsap.fromTo(
        ctaRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: ctaRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToContact = () => {
    const el = document.getElementById('section-contact');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="section-how-it-works"
      className="section-flowing py-20 lg:py-32"
      style={{ background: '#0C1222' }}
    >
      <div className="px-6 lg:px-[8vw]">
        {/* Headline */}
        <div ref={headlineRef} className="text-center mb-16">
          <span className="font-mono-label text-[#4F46E5] mb-4 block">
            HOW IT WORKS
          </span>
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F4F6FF] mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            From Zero to AI in 3 Steps
          </h2>
          <p className="text-lg text-[#A7B0C8] max-w-2xl mx-auto">
            Getting started is simple. No technical knowledge required— 
            we handle everything from setup to ongoing optimization.
          </p>
        </div>

        {/* Steps */}
        <div ref={stepsRef} className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Connection Line (Desktop) */}
            <div className="hidden lg:block absolute top-24 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-[#4F46E5] via-[#7C3AED] to-[#EC4899]" />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
              {steps.map((step, index) => (
                <div key={index} className="step-item relative">
                  {/* Step Number & Icon */}
                  <div className="flex flex-col items-center mb-6">
                    <div 
                      className="w-20 h-20 rounded-2xl flex items-center justify-center mb-4 relative z-10"
                      style={{ backgroundColor: `${step.color}20` }}
                    >
                      <step.icon className="w-10 h-10" style={{ color: step.color }} />
                    </div>
                    <span 
                      className="text-6xl font-bold opacity-20"
                      style={{ 
                        fontFamily: 'Space Grotesk, sans-serif',
                        color: step.color 
                      }}
                    >
                      {step.number}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="text-center">
                    <span 
                      className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-3"
                      style={{ 
                        backgroundColor: `${step.color}20`,
                        color: step.color 
                      }}
                    >
                      {step.duration}
                    </span>
                    <h3
                      className="text-xl font-bold text-[#F4F6FF] mb-3"
                      style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-[#A7B0C8] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div ref={ctaRef} className="text-center mt-16">
          <button
            onClick={scrollToContact}
            className="btn-primary inline-flex items-center gap-2 text-lg px-10 py-4"
          >
            Start Your Free Consultation
            <ArrowRight className="w-5 h-5" />
          </button>
          <p className="text-sm text-[#A7B0C8] mt-4">
            No commitment required. Cancel anytime.
          </p>
        </div>
      </div>
    </section>
  );
}
