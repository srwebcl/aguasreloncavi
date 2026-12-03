import Image from 'next/image';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { getServiceCardImage, type Service } from '@/data/services';

interface ServiceImageCardProps {
  service: Service;
  sizes?: string;
}

// Tarjeta de servicio con la foto de fondo, velo azul de marca, título grande arriba y botón "+" abajo.
export function ServiceImageCard({ service, sizes = '(max-width: 768px) 100vw, 33vw' }: ServiceImageCardProps) {
  const image = getServiceCardImage(service);

  return (
    <Link
      href={`/servicios/${service.slug}`}
      className="group relative isolate flex flex-col justify-between overflow-hidden rounded-2xl aspect-[16/11] md:aspect-[11/12] p-6 md:p-8 bg-[#0B1626] text-white shadow-[0_20px_50px_rgba(15,23,42,0.12)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#38BDF8]/50"
    >
      {image ? (
        <Image
          src={image}
          alt=""
          fill
          sizes={sizes}
          className="-z-20 object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
        />
      ) : (
        <div className="absolute inset-0 -z-20 bg-gradient-to-br from-[#003B73] via-[#0369A1] to-[#0EA5E9]">
          <service.icon className="absolute -right-6 -bottom-6 w-48 h-48 text-white/10" strokeWidth={1} aria-hidden="true" />
        </div>
      )}

      {/* Velo azul: más denso arriba para el título, se aclara hacia abajo y cede al pasar el mouse */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0B3A66]/85 via-[#0B3A66]/45 to-[#0B3A66]/20 transition-opacity duration-500 group-hover:opacity-80" />
      <div className="absolute inset-0 -z-10 bg-[#0369A1]/15 mix-blend-multiply" />

      <h3 className="font-display font-semibold text-[1.75rem] md:text-[2rem] lg:text-[2.35rem] leading-[1.08] tracking-[-0.02em] text-balance max-w-[90%]">
        {service.shortTitle}
      </h3>

      <span
        className="self-end w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#0284C7] text-white flex items-center justify-center shadow-[0_10px_25px_rgba(2,132,199,0.45)] transition-all duration-300 group-hover:bg-white group-hover:text-[#0284C7] group-hover:rotate-90"
        aria-hidden="true"
      >
        <Plus className="w-6 h-6" strokeWidth={2.25} />
      </span>
    </Link>
  );
}
