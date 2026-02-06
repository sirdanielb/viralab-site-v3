import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface NewsletterSectionProps {
  className?: string;
}

const NewsletterSection = ({ className = '' }: NewsletterSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        leftRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        rightRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          delay: 0.1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setEmail('');
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: 'Work', id: 'work' },
    { label: 'Services', id: 'services' },
    { label: 'Process', id: 'process' },
    { label: 'Contact', id: 'contact' },
  ];

  const legalLinks = [
    { label: 'Privacy', id: '#' },
    { label: 'Terms', id: '#' },
    { label: 'Accessibility', id: '#' },
  ];

  return (
    <section
      ref={sectionRef}
      id="newsletter"
      className={`relative bg-viralab-navy py-24 md:py-32 ${className}`}
    >
      <div className="max-w-6xl mx-auto px-[7vw]">
        <div className="grid md:grid-cols-2 gap-16 md:gap-8">
          {/* Left - Newsletter */}
          <div ref={leftRef}>
            <h3 className="font-display text-3xl md:text-4xl font-light text-viralab-white tracking-[-0.02em]">
              Get updates
            </h3>
            <p className="mt-3 text-viralab-gray text-sm">
              One email a month. No noise.
            </p>

            {isSubmitted ? (
              <div className="mt-8 p-4 rounded-xl bg-viralab-magenta/10 border border-viralab-magenta/30">
                <p className="text-viralab-white text-sm">
                  Thanks for subscribing! Check your inbox soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 flex gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="flex-1 px-5 py-3 rounded-full bg-white/5 border border-white/10 text-viralab-white text-sm placeholder:text-viralab-gray/50 focus:outline-none focus:border-viralab-magenta/50 transition-colors"
                />
                <button
                  type="submit"
                  className="cta-button px-5"
                >
                  Subscribe
                  <ArrowRight className="ml-2 w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* Right - Links */}
          <div ref={rightRef} className="grid grid-cols-2 gap-8">
            {/* Navigation links */}
            <div>
              <span className="font-mono text-xs tracking-[0.12em] text-viralab-gray">
                NAVIGATION
              </span>
              <ul className="mt-6 space-y-3">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollToSection(link.id)}
                      className="text-viralab-white hover:text-viralab-magenta transition-colors text-sm"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal links */}
            <div>
              <span className="font-mono text-xs tracking-[0.12em] text-viralab-gray">
                LEGAL
              </span>
              <ul className="mt-6 space-y-3">
                {legalLinks.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => {}}
                      className="text-viralab-white hover:text-viralab-magenta transition-colors text-sm"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
