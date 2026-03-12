import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  TrendingUp, 
  Phone, 
  Calendar, 
  Clock, 
  ArrowUpRight,
  CheckCircle2,
  XCircle
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const beforeAfterData = {
  before: {
    missedCalls: '42%',
    responseTime: '4.5 hours',
    bookings: '12/week',
    adminTime: '25 hrs/week',
  },
  after: {
    missedCalls: '0%',
    responseTime: '< 2 min',
    bookings: '38/week',
    adminTime: '8 hrs/week',
  },
};

const roiMetrics = [
  { label: 'Lead Capture Rate', before: 58, after: 98, unit: '%' },
  { label: 'Response Time', before: 270, after: 2, unit: 'min', inverse: true },
  { label: 'Monthly Bookings', before: 48, after: 152, unit: '' },
  { label: 'Admin Hours Saved', before: 0, after: 68, unit: 'hrs/mo' },
];

export default function ResultsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);
  const beforeAfterRef = useRef<HTMLDivElement>(null);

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

      // Dashboard animation
      gsap.fromTo(
        dashboardRef.current,
        { y: 50, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: dashboardRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Before/After animation
      gsap.fromTo(
        beforeAfterRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          scrollTrigger: {
            trigger: beforeAfterRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="section-results"
      className="section-flowing py-20 lg:py-32"
      style={{ background: '#0C1222' }}
    >
      <div className="px-6 lg:px-[8vw]">
        {/* Headline */}
        <div ref={headlineRef} className="text-center mb-16">
          <span className="font-mono-label text-[#4F46E5] mb-4 block">
            PROVEN RESULTS
          </span>
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F4F6FF] mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Real Businesses. Real ROI.
          </h2>
          <p className="text-lg text-[#A7B0C8] max-w-2xl mx-auto">
            See the dramatic transformation our clients experience within the first 30 days.
          </p>
        </div>

        {/* Dashboard Visualization */}
        <div ref={dashboardRef} className="max-w-5xl mx-auto mb-16">
          <div className="glass-card p-8">
            <div className="flex items-center justify-between mb-8">
              <h3 
                className="text-xl font-bold text-[#F4F6FF]"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Performance Dashboard
              </h3>
              <div className="flex items-center gap-2 text-green-400">
                <TrendingUp className="w-5 h-5" />
                <span className="font-medium">+215% Improvement</span>
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {roiMetrics.map((metric, index) => (
                <div key={index} className="relative">
                  <div className="text-sm text-[#A7B0C8] mb-2">{metric.label}</div>
                  <div className="flex items-end gap-2 mb-3">
                    <span 
                      className="text-3xl font-bold text-[#F4F6FF]"
                      style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                    >
                      {metric.after}
                      {metric.unit}
                    </span>
                    {!metric.inverse && (
                      <span className="flex items-center text-green-400 text-sm">
                        <ArrowUpRight className="w-4 h-4" />
                        {Math.round(((metric.after - metric.before) / metric.before) * 100)}%
                      </span>
                    )}
                    {metric.inverse && (
                      <span className="flex items-center text-green-400 text-sm">
                        <ArrowUpRight className="w-4 h-4" />
                        {Math.round(((metric.before - metric.after) / metric.before) * 100)}%
                      </span>
                    )}
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] rounded-full transition-all duration-1000"
                      style={{ 
                        width: metric.inverse 
                          ? '100%' 
                          : `${(metric.after / (metric.before * 2)) * 100}%` 
                      }}
                    />
                  </div>
                  <div className="text-xs text-[#A7B0C8] mt-1">
                    Before: {metric.before}{metric.unit}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Before & After Comparison */}
        <div ref={beforeAfterRef}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {/* Before */}
            <div className="glass-card p-8 border-red-500/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
                  <XCircle className="w-5 h-5 text-red-400" />
                </div>
                <h3 
                  className="text-xl font-bold text-red-400"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  Before AI
                </h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-white/5">
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-[#A7B0C8]" />
                    <span className="text-[#A7B0C8]">Missed Calls</span>
                  </div>
                  <span className="text-red-400 font-bold">{beforeAfterData.before.missedCalls}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-white/5">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-[#A7B0C8]" />
                    <span className="text-[#A7B0C8]">Avg Response Time</span>
                  </div>
                  <span className="text-red-400 font-bold">{beforeAfterData.before.responseTime}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-white/5">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-[#A7B0C8]" />
                    <span className="text-[#A7B0C8]">Weekly Bookings</span>
                  </div>
                  <span className="text-red-400 font-bold">{beforeAfterData.before.bookings}</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-3">
                    <TrendingUp className="w-5 h-5 text-[#A7B0C8]" />
                    <span className="text-[#A7B0C8]">Admin Time</span>
                  </div>
                  <span className="text-red-400 font-bold">{beforeAfterData.before.adminTime}</span>
                </div>
              </div>
            </div>

            {/* After */}
            <div className="glass-card p-8 border-green-500/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                </div>
                <h3 
                  className="text-xl font-bold text-green-400"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  After AI (30 Days)
                </h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-white/5">
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-[#A7B0C8]" />
                    <span className="text-[#A7B0C8]">Missed Calls</span>
                  </div>
                  <span className="text-green-400 font-bold">{beforeAfterData.after.missedCalls}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-white/5">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-[#A7B0C8]" />
                    <span className="text-[#A7B0C8]">Avg Response Time</span>
                  </div>
                  <span className="text-green-400 font-bold">{beforeAfterData.after.responseTime}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-white/5">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-[#A7B0C8]" />
                    <span className="text-[#A7B0C8]">Weekly Bookings</span>
                  </div>
                  <span className="text-green-400 font-bold">{beforeAfterData.after.bookings}</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-3">
                    <TrendingUp className="w-5 h-5 text-[#A7B0C8]" />
                    <span className="text-[#A7B0C8]">Admin Time</span>
                  </div>
                  <span className="text-green-400 font-bold">{beforeAfterData.after.adminTime}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
