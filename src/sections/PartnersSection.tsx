import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface PartnersSectionProps {
  className?: string;
}

const partners = [
  { name: 'Nova Finance', category: 'Fintech' },
  { name: 'Lumen Health', category: 'Healthcare' },
  { name: 'Kite Media', category: 'Entertainment' },
  { name: 'Arc Studio', category: 'Architecture' },
  { name: 'Northwind', category: 'SaaS' },
  { name: 'Civic Labs', category: 'Nonprofit' },
];

const PartnersSection = ({ className = '' }: PartnersSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const rowsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Label animation
      gsap.fromTo(
        labelRef.current,
        { x: -40, opacity: 0 },
        {
          x: 0,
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

      // Partner rows animation
      rowsRef.current.forEach((row, index) => {
        if (!row) return;

        gsap.fromTo(
          row,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
            delay: index * 0.06,
          }
        );

        // Rule line animation
        const rule = row.querySelector('.rule-line');
        if (rule) {
          gsap.fromTo(
            rule,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.8,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 80%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`relative bg-viralab-navy py-24 md:py-32 ${className}`}
    >
      <div className="max-w-4xl mx-auto px-[7vw]">
        {/* Section label */}
        <div ref={labelRef} className="mb-12">
          <span className="font-mono text-xs tracking-[0.12em] text-viralab-magenta">
            PARTNERS
          </span>
        </div>

        {/* Partner rows */}
        <div className="space-y-0">
          {partners.map((partner, index) => (
            <div
              key={partner.name}
              ref={(el) => { rowsRef.current[index] = el; }}
              className="group py-6"
            >
              <div className="flex items-center justify-between gap-6">
                <h3 className="font-display text-2xl md:text-3xl font-light text-viralab-white group-hover:text-viralab-magenta transition-colors duration-300">
                  {partner.name}
                </h3>
                <span className="text-viralab-gray text-sm font-mono tracking-wide">
                  {partner.category}
                </span>
              </div>
              <div className="rule-line mt-6 origin-left" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
