import type { CSSProperties } from 'react';
import Image from 'next/image';
import type { LucideIcon } from 'lucide-react';
import { MapPin } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { ImageSlot } from '@/components/ui/ImageSlot';
import { cn } from '@/components/ui/Button';
import type { GalleryItem } from '@/data/services';

type Photo = GalleryItem & { src: string };

interface ServiceGalleryProps {
  items: GalleryItem[];
  icon: LucideIcon;
}

function PhotoFrame({ photo, sizes, className, style }: { photo: Photo; sizes: string; className?: string; style?: CSSProperties }) {
  return (
    <figure
      className={cn(
        'group relative overflow-hidden rounded-[2rem] bg-white ring-1 ring-black/5 shadow-[0_30px_80px_rgba(15,23,42,0.14)]',
        className,
      )}
      style={style}
    >
      <Image
        src={photo.src}
        alt={photo.caption}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
      />
      <div className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/15" />
    </figure>
  );
}

const ratioOf = (photo: Photo) => photo.ratio ?? 16 / 9;

// Galería de trabajos: el diseño se adapta a la cantidad de fotos disponibles.
export function ServiceGallery({ items, icon }: ServiceGalleryProps) {
  const photos = items.filter((item): item is Photo => Boolean(item.src));

  return (
    <section className="relative pb-24 md:pb-32 bg-white overflow-hidden">
      <div className="absolute top-1/3 -left-40 w-[520px] h-[520px] rounded-full bg-[#38BDF8]/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -right-40 w-[480px] h-[480px] rounded-full bg-[#0284C7]/10 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 max-w-6xl relative">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12 md:mb-16">
          <div>
            <span className="text-[#0284C7] font-bold tracking-widest uppercase text-sm mb-3 block">Galería</span>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-[#0F172A] leading-tight">Nuestro trabajo</h2>
          </div>
          <p className="inline-flex items-center gap-2 self-start md:self-auto rounded-full bg-[#F0F9FF] border border-[#BAE6FD] px-4 py-2 text-sm font-semibold text-[#0369A1]">
            <MapPin className="w-4 h-4" /> Proyectos en la Región de Los Lagos
          </p>
        </Reveal>

        {/* 1 foto: se muestra completa, en su proporción real */}
        {photos.length === 1 && (
          <Reveal className="mx-auto max-w-5xl">
            <PhotoFrame photo={photos[0]} sizes="(max-width: 1024px) 100vw, 1024px" style={{ aspectRatio: ratioOf(photos[0]) }} />
          </Reveal>
        )}

        {/* 2 fotos: fila justificada; el ancho de cada una es proporcional a su formato, así ambas
            tienen la misma altura y ninguna se recorta */}
        {photos.length === 2 && (
          <div className="flex flex-col md:flex-row gap-5 md:gap-8">
            {photos.map((photo, index) => {
              const share = Math.round((ratioOf(photo) / (ratioOf(photos[0]) + ratioOf(photos[1]))) * 100);
              return (
                <Reveal key={photo.src} delay={index * 150} className="min-w-0" style={{ flex: `${ratioOf(photo)} 1 0%` }}>
                  <PhotoFrame photo={photo} sizes={`(max-width: 768px) 100vw, ${share}vw`} style={{ aspectRatio: ratioOf(photo) }} />
                </Reveal>
              );
            })}
          </div>
        )}

        {/* 3 fotos: una grande a la izquierda y dos apiladas a la derecha. Con fotos 16:9 la grilla
            calza casi exacta, así que se ven prácticamente completas */}
        {photos.length === 3 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
            {photos.map((photo, index) => (
              <Reveal key={photo.src} delay={index * 100} className={index === 0 ? 'md:col-span-2 md:row-span-2' : ''}>
                <PhotoFrame
                  photo={photo}
                  sizes={index === 0 ? '(max-width: 768px) 100vw, 66vw' : '(max-width: 768px) 100vw, 33vw'}
                  className={index === 0 ? 'aspect-video md:aspect-auto md:h-full' : 'aspect-video'}
                />
              </Reveal>
            ))}
          </div>
        )}

        {/* 4 o más fotos: grilla en formato 16:9 */}
        {photos.length >= 4 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
            {photos.map((photo, index) => (
              <Reveal key={photo.src} delay={(index % 2) * 100}>
                <PhotoFrame photo={photo} sizes="(max-width: 640px) 100vw, 50vw" className="aspect-video" />
              </Reveal>
            ))}
          </div>
        )}

        {/* Sin fotos aún: espacios de marca (en desarrollo indican qué foto va en cada uno) */}
        {photos.length === 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 md:auto-rows-[260px] gap-5 md:gap-6">
            {items.map((item, index) => (
              <Reveal key={item.caption} delay={index * 100} className={index === 0 ? 'md:col-span-2 md:row-span-2' : ''}>
                <ImageSlot
                  alt={item.caption}
                  icon={icon}
                  caption={item.caption}
                  className="h-full min-h-[260px] rounded-[2rem]"
                />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
