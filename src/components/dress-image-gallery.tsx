"use client"

import Image from 'next/image';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import type { Dress } from '@/lib/dresses';

export function DressImageGallery({ dress }: { dress: Dress }) {
  const mainImage = dress.images[0];
  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className="cursor-zoom-in group relative aspect-[2/3] w-full overflow-hidden rounded-lg shadow-lg">
          <Image
            src={mainImage.url}
            alt={mainImage.alt}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={mainImage.hint}
            priority
          />
           <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
        </div>
      </DialogTrigger>
      <DialogContent className="max-w-4xl p-2 border-0 bg-transparent shadow-none">
        <Image
          src={mainImage.url}
          alt={mainImage.alt}
          width={1200}
          height={1800}
          className="w-full h-auto object-contain rounded-lg"
          data-ai-hint={mainImage.hint}
        />
      </DialogContent>
    </Dialog>
  );
}
