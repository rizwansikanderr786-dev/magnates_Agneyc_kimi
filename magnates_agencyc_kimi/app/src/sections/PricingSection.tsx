import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Sparkles, Zap, Crown, Shield, Clock, ArrowRight, AlertCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const packages = [
  {
    name: 'Starter',
    icon: Sparkles,
    price: '$997',
    subtitle: 'One-time setup',
    description: 'Perfect for small businesses testing AI automation',
    features: [
      'AI call answering & routing',
      'SMS auto-reply system',
      'Basic lead capture forms',
      'Email notifications',
      '1 phone number included',
      '48-hour setup',
      '30-day support',
    ],
    cta: 'Get Started',
    popular: false,
    color: 'from-blue-500 to-cyan-400',
  },
  {
    name: 'Growth',
    icon: Zap,
    price: '$1,997',
    subtitle: 'One-time setup',
    description: 'For businesses ready to scale their operations',
    features: [
      'Everything in Starter',
      'Website chat widget',
      'CRM integration (HubSpot, Salesforce)',
      'Appointment booking system',
      'Lead qualification AI',
      '3 phone numbers included',
      'Priority support',
      'Monthly optimization',
    ],
    cta: 'Most Popular',
    popular: true,
    color: 'from-purple-500 to-pink-400',
  },
  {
    name: 'Scale',
    icon: Crown,
    price: '$2,997',
    monthly: '+$297/mo',
    subtitle: 'Enterprise solution',
    description: 'For multi-location teams and high-volume businesses',
    features: [
      'Everything in Growth',
      'Multi-location support',
      'Advanced routing rules',
      'Custom AI workflows',
      'Analytics dashboard',
      'API access',
      'Dedicated account manager',
      'Unlimited phone numbers',
      'White-label options',
    ],
    cta: 'Contact Sales',
    popular: false,
    color: 'from-amber-500 to-orange-400',
  },
];

const guarantees = [
  { icon: Shield, text: '30-Day Money-Back Guarantee' },
  { icon: Clock, text: 'Setup in 48 Hours or Less' },
  { icon: Check, text: 'No Long-Term Contracts' },
];

export default function PricingSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const urgencyRef = useRef<HTMLDivElement>(null);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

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

      // Cards animation
      const cards = cardsRef.current?.querySelectorAll('.pricing-card');
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 50, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.15,
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Urgency banner animation
      gsap.fromTo(
        urgencyRef.current,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: urgencyRef.current,
            start: 'top 90%',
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
      id="section-pricing"
      className="section-flowing py-20 lg:py-32"
      style={{ background: '#07080B' }}
    >
      <div className="px-6 lg:px-[8vw]">
        {/* Headline */}
        <div ref={headlineRef} className="text-center mb-12">
          <span className="font-mono-label text-[#4F46E5] mb-4 block">
            TRANSPARENT PRICING
          </span>
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F4F6FF] mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Invest in Growth
          </h2>
          <p className="text-lg text-[#A7B0C8] max-w-2xl mx-auto">
            One-time setup fee. No hidden costs. Start capturing more leads immediately 
            with our proven AI systems.
          </p>
        </div>

        {/* Urgency Banner */}
        <div ref={urgencyRef} className="max-w-3xl mx-auto mb-12">
          <div className="glass-card p-4 border-amber-500/30 bg-amber-500/5">
            <div className="flex items-center justify-center gap-3 text-amber-400">
              <AlertCircle className="w-5 h-5" />
              <span className="font-medium">
                Limited Time: Only 3 onboarding slots remaining this month
              </span>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto mb-16"
        >
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`pricing-card glass-card p-8 relative transition-all duration-500 ${
                pkg.popular ? 'border-[#4F46E5]/50 scale-105' : ''
              } ${hoveredCard === index ? '-translate-y-2' : ''}`}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Popular badge */}
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1.5 bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white text-sm font-medium rounded-full flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    Most Popular
                  </span>
                </div>
              )}

              {/* Icon */}
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${pkg.color} flex items-center justify-center mb-6`}>
                <pkg.icon className="w-7 h-7 text-white" />
              </div>

              {/* Name & Description */}
              <h3
                className="text-2xl font-bold text-[#F4F6FF] mb-1"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                {pkg.name}
              </h3>
              <p className="text-sm text-[#A7B0C8] mb-4">{pkg.description}</p>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span
                    className="text-5xl font-bold text-[#F4F6FF]"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    {pkg.price}
                  </span>
                  {pkg.monthly && (
                    <span className="text-lg text-[#A7B0C8]">{pkg.monthly}</span>
                  )}
                </div>
                <span className="text-sm text-[#A7B0C8]">{pkg.subtitle}</span>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, fidx) => (
                  <li key={fidx} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <span className="text-[#A7B0C8] text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                onClick={scrollToContact}
                className={`w-full py-4 rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
                  pkg.popular
                    ? 'btn-primary'
                    : 'btn-secondary hover:bg-white/10'
                }`}
              >
                {pkg.cta}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Guarantees */}
        <div className="max-w-4xl mx-auto">
          <div className="glass-card p-8">
            <div className="text-center mb-6">
              <h3 
                className="text-xl font-bold text-[#F4F6FF] mb-2"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Our Promise to You
              </h3>
              <p className="text-[#A7B0C8]">
                We're confident you'll love the results. That's why we offer:
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {guarantees.map((guarantee, index) => (
                <div key={index} className="flex items-center gap-3 justify-center">
                  <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                    <guarantee.icon className="w-5 h-5 text-green-400" />
                  </div>
                  <span className="text-[#F4F6FF] font-medium text-sm">{guarantee.text}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-white/5 text-center">
              <p className="text-[#A7B0C8] text-sm">
                <span className="text-[#F4F6FF] font-medium">Satisfaction Guarantee:</span>{' '}
                If our AI doesn't significantly improve your lead response within 30 days, 
                we'll continue optimizing until it does — or your money back.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
