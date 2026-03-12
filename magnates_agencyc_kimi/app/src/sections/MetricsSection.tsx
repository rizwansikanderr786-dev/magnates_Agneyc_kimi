import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TrendingUp, Clock, Briefcase, Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const metrics = [
  {
    icon: TrendingUp,
    value: '3×',
    label: 'more leads captured',
    description: 'Average increase in qualified leads within 30 days',
  },
  {
    icon: Clock,
    value: '<2min',
    label: 'response time',
    description: 'Average AI response time to new inquiries',
  },
  {
    icon: Briefcase,
    value: '40%',
    label: 'less admin time',
    description: 'Reduction in manual follow-up tasks',
  },
];

const testimonials = [
  {
    quote: "We stopped losing after-hours leads the first week. It's like having a 24/7 receptionist.",
    author: 'Sarah M.',
    role: 'Clinic Owner',
  },
  {
    quote: "It books appointments while we're on-site. Our calendar stays full without us lifting a finger.",
    author: 'Michael R.',
    role: 'Contractor',
  },
];

export default function MetricsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Headline animation
      gsap.fromTo(
        headlineRef.current,
        { y: 24, opacity: 0 },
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

      // Metrics cards animation
      const metricCards = metricsRef.current?.querySelectorAll('.metric-card');
      if (metricCards) {
        gsap.fromTo(
          metricCards,
          { y: 40, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.15,
            scrollTrigger: {
              trigger: metricsRef.current,
              start: 'top 75%',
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
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.2,
            scrollTrigger: {
              trigger: testimonialsRef.current,
              start: 'top 80%',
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
      id="section-metrics"
      className="section-flowing py-20 lg:py-32"
      style={{ background: '#0C1222' }}
    >
      <div className="px-6 lg:px-[8vw]">
        {/* Headline */}
        <div ref={headlineRef} className="text-center mb-16">
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F4F6FF] mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Built for real business outcomes.
          </h2>
          <p className="text-lg text-[#A7B0C8] max-w-2xl mx-auto">
            Our AI receptionist doesn't just answer calls—it transforms your entire lead capture process.
          </p>
        </div>

        {/* Metrics Grid */}
        <div
          ref={metricsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16"
        >
          {metrics.map((metric, index) => (
            <div
              key={index}
              className="metric-card glass-card p-8 text-center hover:border-[#4F46E5]/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-full bg-[#4F46E5]/20 flex items-center justify-center mx-auto mb-4">
                <metric.icon className="w-6 h-6 text-[#4F46E5]" />
              </div>
              <div
                className="text-5xl lg:text-6xl font-bold text-[#4F46E5] mb-2"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                {metric.value}
              </div>
              <div className="text-lg font-medium text-[#F4F6FF] mb-2">
                {metric.label}
              </div>
              <p className="text-sm text-[#A7B0C8]">{metric.description}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div
          ref={testimonialsRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="testimonial-card glass-card p-8"
            >
              <Quote className="w-8 h-8 text-[#4F46E5]/50 mb-4" />
              <p className="text-lg text-[#F4F6FF] mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#4F46E5]/20 flex items-center justify-center">
                  <span className="text-sm font-medium text-[#4F46E5]">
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
