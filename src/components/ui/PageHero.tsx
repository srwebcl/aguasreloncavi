import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface PageHeroProps {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  breadcrumb: string;
  children?: React.ReactNode;
  /** Versión más baja y discreta, para páginas donde el contenido es el protagonista (catálogo). */
  compact?: boolean;
}

// Encabezado común de subpáginas (catálogo, pedido, contacto).
export function PageHero({ eyebrow, title, description, breadcrumb, children, compact = false }: PageHeroProps) {
  return (
    <section className={`relative bg-[#F8FAFC] overflow-hidden ${compact ? 'pt-6 pb-8 md:pt-8 md:pb-10' : 'pt-8 pb-14 md:pt-12 md:pb-20'}`}>
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full bg-[#38BDF8]/15 blur-3xl pointer-events-none" />
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <nav aria-label="Breadcrumb" className={`flex items-center gap-1.5 text-sm font-medium text-gray-500 ${compact ? 'mb-6 md:mb-8' : 'mb-10 md:mb-14'}`}>
          <Link href="/" className="hover:text-[#0284C7] transition-colors">Inicio</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-[#0F172A]">{breadcrumb}</span>
        </nav>
        <div className="max-w-3xl">
          <span className={`text-[#0284C7] font-bold tracking-widest uppercase text-sm ${compact ? 'mb-2' : 'mb-4'} block opacity-0 animate-fade-in-up`}>{eyebrow}</span>
          <h1 className={`${compact ? 'text-3xl md:text-[2.75rem] mb-3' : 'text-4xl md:text-6xl mb-6'} font-display font-black text-[#0F172A] leading-[1.08] tracking-tight opacity-0 animate-fade-in-up`} style={{ animationDelay: '120ms' }}>
            {title}
          </h1>
          <p className={`${compact ? 'text-base md:text-lg' : 'text-lg md:text-xl'} text-gray-600 max-w-2xl opacity-0 animate-fade-in-up`} style={{ animationDelay: '240ms' }}>
            {description}
          </p>
        </div>
        {children && (
          <div className={`${compact ? 'mt-6' : 'mt-10'} opacity-0 animate-fade-in-up`} style={{ animationDelay: '360ms' }}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
