import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface FooterSectionProps {
  className?: string;
}

const FooterSection = ({ className = '' }: FooterSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={sectionRef}
      className={`relative bg-viralab-navy py-12 md:py-16 ${className}`}
    >
      <div
        ref={contentRef}
        className="max-w-6xl mx-auto px-[7vw] text-center"
      >
        <p className="font-mono text-xs tracking-[0.12em] text-viralab-gray">
          © VIRALAB 2026
        </p>
        <p className="mt-2 text-viralab-gray/60 text-xs">
          Built with care. Designed to move.
        </p>
      </div>
    </footer>
  );
};

export default FooterSection;
