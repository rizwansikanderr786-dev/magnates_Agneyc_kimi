import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  MessageSquare, 
  Phone, 
  Users, 
  Database, 
  Workflow,
  ArrowRight
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: MessageSquare,
    title: 'AI Chatbots',
    description: 'Intelligent chatbots that engage website visitors, answer questions, and qualify leads in real-time.',
    features: ['24/7 Website Chat', 'Instant Responses', 'Lead Qualification'],
    color: 'from-blue-500 to-cyan-400',
  },
  {
    icon: Phone,
    title: 'Multi-Channel Assistants',
    description: 'Unified AI that handles calls, texts, emails, and social media messages from one platform.',
    features: ['Call Answering', 'SMS Replies', 'Email Automation'],
    color: 'from-purple-500 to-pink-400',
  },
  {
    icon: Users,
    title: 'Lead Nurturing',
    description: 'Automated follow-up sequences that keep prospects engaged until they\'re ready to buy.',
    features: ['Smart Follow-ups', 'Drip Campaigns', 'Behavior Tracking'],
    color: 'from-orange-500 to-amber-400',
  },
  {
    icon: Database,
    title: 'CRM Integration',
    description: 'Seamless connection with your existing CRM to log interactions and update records automatically.',
    features: ['Auto Data Entry', 'Lead Scoring', 'Pipeline Updates'],
    color: 'from-green-500 to-emerald-400',
  },
  {
    icon: Workflow,
    title: 'Workflow Automation',
    description: 'Custom automation that streamlines your entire customer journey from first contact to close.',
    features: ['Custom Triggers', 'Smart Routing', 'Task Automation'],
    color: 'from-indigo-500 to-violet-400',
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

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
      const cards = cardsRef.current?.querySelectorAll('.service-card');
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 50, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.1,
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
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
      id="section-services"
      className="section-flowing py-20 lg:py-32"
      style={{ background: '#07080B' }}
    >
      <div className="px-6 lg:px-[8vw]">
        {/* Headline */}
        <div ref={headlineRef} className="text-center mb-16">
          <span className="font-mono-label text-[#4F46E5] mb-4 block">
            OUR SERVICES
          </span>
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F4F6FF] mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Complete AI Automation
          </h2>
          <p className="text-lg text-[#A7B0C8] max-w-2xl mx-auto">
            From first contact to closed deal, our AI systems handle every step 
            of your customer communication workflow.
          </p>
        </div>

        {/* Services Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto"
        >
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card glass-card p-8 group hover:border-[#4F46E5]/40 transition-all duration-500 cursor-pointer"
              onClick={scrollToContact}
            >
              {/* Icon */}
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-7 h-7 text-white" />
              </div>

              {/* Title */}
              <h3
                className="text-2xl font-bold text-[#F4F6FF] mb-3 group-hover:text-[#4F46E5] transition-colors"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-[#A7B0C8] mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, fidx) => (
                  <li key={fidx} className="flex items-center gap-2 text-sm text-[#A7B0C8]">
                    <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color}`} />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div className="flex items-center gap-2 text-[#4F46E5] font-medium group-hover:gap-3 transition-all">
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
