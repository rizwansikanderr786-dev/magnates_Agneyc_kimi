import { useRef, useLayoutEffect, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Send, 
  Rocket, 
  Puzzle, 
  FileCheck, 
  Instagram, 
  Facebook, 
  Linkedin, 
  Twitter, 
  Mail, 
  Phone,
  Calendar,
  Clock,
  AlertCircle,
  CheckCircle,
  ArrowRight,
  Sparkles
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  { icon: Rocket, text: 'Deploy in 48 hours' },
  { icon: Puzzle, text: 'Works with your existing tools' },
  { icon: FileCheck, text: 'No long-term contracts' },
];

const socialLinks = [
  { icon: Instagram, href: 'https://www.instagram.com/magnatesagency/', label: 'Instagram' },
  { icon: Facebook, href: 'https://web.facebook.com/MagnatesAgencyy/', label: 'Facebook' },
  { icon: Linkedin, href: 'https://www.linkedin.com/company/magnatesagency/', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://x.com/MagnatesAgency', label: 'Twitter' },
];

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showStickyCTA, setShowStickyCTA] = useState(false);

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

      // Form animation
      gsap.fromTo(
        formRef.current,
        { y: 40, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: formRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Show sticky CTA after scrolling past hero
  useEffect(() => {
    const handleScroll = () => {
      setShowStickyCTA(window.scrollY > window.innerHeight);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Submit to Netlify Forms
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData as any).toString(),
      });
      
      if (response.ok) {
        setIsSubmitted(true);
        setFormData({ name: '', email: '', company: '', phone: '', message: '' });
      }
    } catch (error) {
      console.error('Form submission error:', error);
    }
    
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <>
      {/* Sticky CTA Bar */}
      <div 
        className={`fixed bottom-0 left-0 right-0 z-50 transition-transform duration-500 ${
          showStickyCTA ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="bg-[#07080B]/95 backdrop-blur-xl border-t border-white/10 px-6 py-4">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center">
                <Clock className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <div className="text-[#F4F6FF] font-medium">Limited spots available</div>
                <div className="text-sm text-[#A7B0C8]">Book your free consultation today</div>
              </div>
            </div>
            <button
              onClick={scrollToForm}
              className="btn-primary flex items-center gap-2 whitespace-nowrap"
            >
              Book Free Consultation
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <section
        ref={sectionRef}
        id="section-contact"
        className="section-flowing py-20 lg:py-32 pb-32"
        style={{ background: '#0C1222' }}
      >
        {/* Radial glow */}
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at 70% 50%, rgba(79, 70, 229, 0.15) 0%, transparent 50%)',
          }}
        />

        <div className="relative z-10 px-6 lg:px-[8vw]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 max-w-6xl mx-auto">
            {/* Left: Headline + Benefits */}
            <div ref={headlineRef}>
              {/* Urgency Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400 mb-6">
                <AlertCircle className="w-4 h-4" />
                <span className="text-sm font-medium">Only 3 spots left this month</span>
              </div>

              <h2
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F4F6FF] mb-6"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Let's Build Your{' '}
                <span className="text-gradient">AI Front Desk</span>
              </h2>
              <p className="text-lg text-[#A7B0C8] mb-8">
                Ready to stop missing calls and start capturing every lead? 
                Book a free 15-minute consultation and discover how AI can transform your business.
              </p>

              {/* Benefits */}
              <div className="space-y-4 mb-10">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#4F46E5]/20 flex items-center justify-center">
                      <benefit.icon className="w-5 h-5 text-[#4F46E5]" />
                    </div>
                    <span className="text-[#F4F6FF]">{benefit.text}</span>
                  </div>
                ))}
              </div>

              {/* What to expect */}
              <div className="glass-card p-6 mb-8">
                <h3 className="text-lg font-bold text-[#F4F6FF] mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#4F46E5]" />
                  What happens next?
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-[#A7B0C8]">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <span>15-min discovery call to understand your needs</span>
                  </li>
                  <li className="flex items-start gap-3 text-[#A7B0C8]">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <span>Custom AI solution proposal within 24 hours</span>
                  </li>
                  <li className="flex items-start gap-3 text-[#A7B0C8]">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <span>48-hour deployment once you approve</span>
                  </li>
                </ul>
              </div>

              {/* Direct contact */}
              <div className="space-y-3">
                <a
                  href="tel:+15109481380"
                  className="flex items-center gap-3 text-[#A7B0C8] hover:text-[#F4F6FF] transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  +1 (510) 948-1380
                </a>
                <a
                  href="mailto:hello@magnates.agency"
                  className="flex items-center gap-3 text-[#A7B0C8] hover:text-[#F4F6FF] transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  hello@magnates.agency
                </a>
              </div>
            </div>

            {/* Right: Form */}
            <div ref={formRef}>
              <div className="glass-card p-8">
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-green-400" />
                    </div>
                    <h3
                      className="text-2xl font-bold text-[#F4F6FF] mb-2"
                      style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                    >
                      Message Sent!
                    </h3>
                    <p className="text-[#A7B0C8] mb-6">
                      We'll get back to you within 24 hours to schedule your consultation.
                    </p>
                    <div className="text-sm text-[#A7B0C8]">
                      Prefer to talk now?{' '}
                      <a href="tel:+15109481380" className="text-[#4F46E5] hover:underline">
                        Call us at (510) 948-1380
                      </a>
                    </div>
                  </div>
                ) : (
                  <form 
                    name="contact"
                    method="POST"
                    data-netlify="true"
                    data-netlify-honeypot="bot-field"
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    {/* Netlify form requirements */}
                    <input type="hidden" name="form-name" value="contact" />
                    <div hidden>
                      <input name="bot-field" />
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm text-[#A7B0C8] mb-2">Name *</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-[#F4F6FF] placeholder-[#A7B0C8]/50 focus:outline-none focus:border-[#4F46E5]/50 transition-colors"
                          placeholder="John Smith"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-[#A7B0C8] mb-2">Email *</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-[#F4F6FF] placeholder-[#A7B0C8]/50 focus:outline-none focus:border-[#4F46E5]/50 transition-colors"
                          placeholder="john@company.com"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm text-[#A7B0C8] mb-2">Company</label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-[#F4F6FF] placeholder-[#A7B0C8]/50 focus:outline-none focus:border-[#4F46E5]/50 transition-colors"
                          placeholder="Your Company"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-[#A7B0C8] mb-2">Phone</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-[#F4F6FF] placeholder-[#A7B0C8]/50 focus:outline-none focus:border-[#4F46E5]/50 transition-colors"
                          placeholder="(555) 123-4567"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm text-[#A7B0C8] mb-2">Message</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-[#F4F6FF] placeholder-[#A7B0C8]/50 focus:outline-none focus:border-[#4F46E5]/50 transition-colors resize-none"
                        placeholder="Tell us about your business and what you're looking to automate..."
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-70 py-4"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Book Free Consultation
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                    <p className="text-xs text-center text-[#A7B0C8]">
                      By submitting, you agree to our privacy policy. 
                      We'll never share your information.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="relative z-10 mt-20 pt-10 border-t border-white/5">
          <div className="px-6 lg:px-[8vw]">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              {/* Logo */}
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <span 
                  className="text-xl font-bold text-[#F4F6FF]"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  Magnates Agency
                </span>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#A7B0C8] hover:text-[#F4F6FF] hover:bg-white/10 transition-all"
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>

              {/* Copyright */}
              <div className="text-sm text-[#A7B0C8]">
                © {new Date().getFullYear()} Magnates Agency. All rights reserved.
              </div>
            </div>
          </div>
        </footer>
      </section>
    </>
  );
}
