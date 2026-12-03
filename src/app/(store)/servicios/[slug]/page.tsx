import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { ArrowRight, CheckCircle2, ChevronRight, ClipboardCheck, Clock, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { services, getServiceBySlug, getServiceCardImage } from '@/data/services';
import { generateServiceWhatsAppLink } from '@/utils/whatsapp';
import { Reveal } from '@/components/ui/Reveal';
import { ServiceContactSection } from '@/components/ui/ServiceContactSection';
import { ServiceGallery } from '@/components/ui/ServiceGallery';
import { ServiceImageCard } from '@/components/ui/ServiceImageCard';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: `${service.title} en Puerto Montt | Aguas Reloncaví`,
    description: service.summary,
  };
}

const trustPoints = [
  { icon: Clock, label: 'Respuesta en 24 h hábiles' },
  { icon: MapPin, label: 'Puerto Montt y alrededores' },
  { icon: ShieldCheck, label: 'Trabajos con garantía' },
  { icon: ClipboardCheck, label: 'Visita técnica y diagnóstico sin compromiso' },
];

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const whatsappLink = generateServiceWhatsAppLink(service.title);
  // Otros servicios: primero los que tienen foto, para que las tarjetas luzcan su imagen de fondo
  const otherServices = services
    .filter((s) => s.slug !== service.slug)
    .sort((a, b) => Number(Boolean(getServiceCardImage(b))) - Number(Boolean(getServiceCardImage(a))))
    .slice(0, 3);
  const titleWords = service.title.split(' ');
  const hero = service.heroImage;

  return (
    <>
      {/* Hero: la foto es el fondo a pantalla completa; el texto va sobre un degradado oscuro */}
      <section className="relative isolate overflow-hidden bg-[#0B1626] text-white min-h-[calc(100svh-72px)] lg:min-h-[min(820px,calc(100svh-80px))] flex flex-col">
        {hero ? (
          <Image
            src={hero.src}
            alt=""
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover scale-[1.02] animate-hero-zoom"
            style={{ objectPosition: hero.position ?? 'center' }}
          />
        ) : (
          <div className="absolute inset-0 -z-20 bg-gradient-to-br from-[#003B73] via-[#0369A1] to-[#0EA5E9]" />
        )}
        {/* Móvil: oscurece de abajo hacia arriba; escritorio: de izquierda a derecha */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0B1626] via-[#0B1626]/80 via-45% to-[#0B1626]/10 lg:bg-gradient-to-r lg:from-[#0B1626]/95 lg:via-[#0B1626]/75 lg:via-50% lg:to-[#0B1626]/5" />
        <div className="absolute inset-x-0 top-0 h-32 -z-10 bg-gradient-to-b from-[#0B1626]/50 to-transparent" />

        <div className="container mx-auto px-4 max-w-6xl flex-1 flex flex-col pt-5 pb-8 lg:pt-7 lg:pb-14">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-white/60">
            <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/#servicios" className="hover:text-white transition-colors">Servicios</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-white/90 truncate">{service.shortTitle}</span>
          </nav>

          <div className="flex-1 flex flex-col justify-end lg:justify-center max-w-2xl pt-10">
            <h1
              className="font-display font-semibold text-[2.1rem] sm:text-5xl lg:text-6xl xl:text-[4.25rem] leading-[1.04] tracking-[-0.03em] text-balance mb-4 lg:mb-6"
              aria-label={service.title}
            >
              {titleWords.map((word, i) => (
                <span key={i} aria-hidden="true" className="inline-block opacity-0 animate-fade-in-up mr-[0.22em]" style={{ animationDelay: `${100 + i * 60}ms` }}>
                  {word}
                </span>
              ))}
            </h1>

            <p className="text-[15px] sm:text-lg lg:text-xl font-light text-white/80 leading-relaxed mb-6 lg:mb-9 max-w-xl opacity-0 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
              {service.summary}
            </p>

            <div className="flex gap-3 sm:gap-4 mb-6 lg:mb-10 opacity-0 animate-fade-in-up" style={{ animationDelay: '500ms' }}>
              <a
                href="#contacto"
                className="group flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-white text-[#0B1626] px-5 sm:px-8 py-3 sm:py-4 rounded-full font-semibold sm:text-lg hover:bg-[#E0F2FE] transition-colors shadow-[0_10px_30px_rgba(0,0,0,0.25)] whitespace-nowrap"
              >
                <span>Cotizar<span className="hidden sm:inline"> servicio</span></span> <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md text-white border border-white/30 px-5 sm:px-8 py-3 sm:py-4 rounded-full font-semibold sm:text-lg hover:bg-white/20 hover:border-white/50 transition-colors"
              >
                <MessageCircle className="w-5 h-5" /> WhatsApp
              </a>
            </div>

            <ul className="grid grid-cols-2 gap-x-5 gap-y-3 pt-5 lg:pt-6 border-t border-white/15 max-w-xl opacity-0 animate-fade-in-up" style={{ animationDelay: '600ms' }}>
              {trustPoints.map((point) => (
                <li key={point.label} className="flex items-center gap-2.5 text-xs sm:text-sm font-normal text-white/75">
                  <point.icon className="w-4 h-4 shrink-0 text-[#7DD3FC]" strokeWidth={1.75} /> {point.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Descripción + Proceso */}
      <section id="detalle" className="py-20 md:py-28 bg-white scroll-mt-24">
        <div className="container mx-auto px-4 max-w-6xl grid lg:grid-cols-[1.3fr_1fr] gap-12 lg:gap-20">
          <Reveal>
            <span className="text-[#0284C7] font-bold tracking-widest uppercase text-sm mb-3 block">El servicio</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-[#0F172A] mb-6 leading-tight">¿En qué consiste?</h2>
            <div className="space-y-5 text-lg text-gray-600 leading-relaxed">
              {service.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={150} className="bg-[#F8FAFC] rounded-[2rem] border border-gray-100 p-8 md:p-10 h-fit">
            <h3 className="text-xl font-display font-bold text-[#0F172A] mb-8">Cómo trabajamos</h3>
            <ol className="relative">
              {service.steps.map((step, index) => (
                <li key={step} className="relative flex gap-4 pb-8 last:pb-0">
                  {index < service.steps.length - 1 && (
                    <span className="absolute left-[19px] top-10 bottom-0 w-0.5 bg-gradient-to-b from-[#0284C7]/40 to-[#0284C7]/5" aria-hidden="true" />
                  )}
                  <span className="relative w-10 h-10 shrink-0 rounded-full bg-white border-2 border-[#0284C7] text-[#0284C7] font-display font-bold flex items-center justify-center text-sm">
                    {index + 1}
                  </span>
                  <span className="pt-2 font-semibold text-gray-700">{step}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Galería */}
      <ServiceGallery items={service.gallery} icon={service.icon} />

      {/* Beneficios */}
      <section className="py-20 md:py-28 bg-[#F8FAFC]">
        <div className="container mx-auto px-4 max-w-6xl">
          <Reveal className="text-center mb-14">
            <span className="text-[#0284C7] font-bold tracking-widest uppercase text-sm mb-2 block">Beneficios</span>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-[#0F172A]">¿Por qué elegirnos?</h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.benefits.map((benefit, index) => (
              <Reveal key={benefit.title} delay={index * 100}>
                <div className="h-full bg-white rounded-3xl p-7 border border-gray-100 shadow-[0_4px_20px_rgba(15,23,42,0.04)] hover:shadow-[0_20px_50px_rgba(2,132,199,0.12)] hover:-translate-y-1 transition-all duration-300">
                  <span className="w-12 h-12 rounded-2xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center mb-5">
                    <CheckCircle2 className="w-6 h-6" />
                  </span>
                  <h3 className="text-lg font-display font-bold text-[#0F172A] mb-2">{benefit.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{benefit.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contacto */}
      <ServiceContactSection serviceTitle={service.title} title={`Cotiza: ${service.shortTitle.toLowerCase()}`} />

      {/* Otros servicios */}
      <section className="py-20 md:py-28 bg-[#F8FAFC]">
        <div className="container mx-auto px-4 max-w-6xl">
          <Reveal className="flex items-end justify-between gap-4 mb-10 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-[#0F172A]">Otros servicios</h2>
            <Link href="/#servicios" className="hidden sm:inline-flex items-center gap-2 text-sm font-bold text-[#0284C7] hover:text-[#0F172A] transition-colors">
              Ver todos <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-8">
            {otherServices.map((other, index) => (
              <Reveal key={other.slug} delay={index * 100}>
                <ServiceImageCard service={other} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
