import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote, Star, TrendingUp, Users, Clock, Building2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Client logos as simple text/icons for now
const clientLogos = [
  { name: 'MedCare Clinic', icon: Building2 },
  { name: 'Summit Realty', icon: Building2 },
  { name: 'Elite Contractors', icon: Building2 },
  { name: 'Lawson & Partners', icon: Building2 },
  { name: 'Glow Med Spa', icon: Building2 },
  { name: 'Bistro 52', icon: Building2 },
];

const testimonials = [
  {
    quote: "We went from missing 40% of after-hours calls to capturing every single lead. Our appointment bookings increased by 65% in the first month alone.",
    author: 'Dr. Sarah Mitchell',
    role: 'Owner, MedCare Clinic',
    metric: '65% more bookings',
    rating: 5,
  },
  {
    quote: "The AI handles our initial inquiries perfectly. It qualifies leads, answers common questions, and only passes hot prospects to our sales team. Game changer.",
    author: 'Michael Rodriguez',
    role: 'Director, Summit Realty Group',
    metric: '3x lead quality',
    rating: 5,
  },
  {
    quote: "As a contractor, I'm always on job sites. Now my AI receptionist books consultations while I work. Best investment we've made this year.",
    author: 'James Chen',
    role: 'Founder, Elite Contractors',
    metric: '40 hours saved/month',
    rating: 5,
  },
];

const stats = [
  { icon: TrendingUp, value: '3.2x', label: 'Average ROI', suffix: '' },
  { icon: Users, value: '500+', label: 'Businesses Served', suffix: '+' },
  { icon: Clock, value: '2', label: 'Min Avg Response', suffix: 'min' },
];

export default function SocialProofSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const logosRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);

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

      // Logos animation
      const logos = logosRef.current?.querySelectorAll('.client-logo');
      if (logos) {
        gsap.fromTo(
          logos,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.08,
            scrollTrigger: {
              trigger: logosRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Stats animation
      const statItems = statsRef.current?.querySelectorAll('.stat-item');
      if (statItems) {
        gsap.fromTo(
          statItems,
          { y: 30, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.15,
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Testimonials animation
      const testimonialCards = testimonialsRef.current?.querySelectorAll('.testimonial-card');
      if (testimonialCards) {
        gsap.fromTo(
          testimonialCards,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.15,
            scrollTrigger: {
              trigger: testimonialsRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="section-social-proof"
      className="section-flowing py-20 lg:py-32"
      style={{ background: '#07080B' }}
    >
      <div className="px-6 lg:px-[8vw]">
        {/* Headline */}
        <div ref={headlineRef} className="text-center mb-12">
          <span className="font-mono-label text-[#4F46E5] mb-4 block">
            TRUSTED BY INDUSTRY LEADERS
          </span>
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F4F6FF] mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Results That Speak
          </h2>
          <p className="text-lg text-[#A7B0C8] max-w-2xl mx-auto">
            Join 500+ businesses already transforming their customer communication with AI.
          </p>
        </div>

        {/* Client Logos */}
        <div ref={logosRef} className="mb-16">
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12">
            {clientLogos.map((client, index) => (
              <div 
                key={index} 
                className="client-logo flex items-center gap-3 px-6 py-4 glass-card hover:border-[#4F46E5]/30 transition-all cursor-default"
              >
                <client.icon className="w-6 h-6 text-[#4F46E5]" />
                <span className="text-[#A7B0C8] font-medium">{client.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div ref={statsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-4xl mx-auto mb-16">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="stat-item glass-card p-6 text-center hover:border-[#4F46E5]/30 transition-all"
            >
              <div className="w-12 h-12 rounded-full bg-[#4F46E5]/20 flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-6 h-6 text-[#4F46E5]" />
              </div>
              <div 
                className="text-4xl lg:text-5xl font-bold text-[#F4F6FF] mb-1"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                {stat.value}
                <span className="text-2xl text-[#4F46E5]">{stat.suffix}</span>
              </div>
              <div className="text-sm text-[#A7B0C8]">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div 
          ref={testimonialsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className="testimonial-card glass-card p-8 hover:border-[#4F46E5]/30 transition-all"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Quote */}
              <Quote className="w-8 h-8 text-[#4F46E5]/30 mb-4" />
              <p className="text-[#F4F6FF] mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>

              {/* Metric Badge */}
              <div className="inline-block px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-sm font-medium mb-6">
                {testimonial.metric}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center">
                  <span className="text-white font-medium">
                    {testimonial.author.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="font-medium text-[#F4F6FF]">{testimonial.author}</div>
                  <div className="text-sm text-[#A7B0C8]">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
