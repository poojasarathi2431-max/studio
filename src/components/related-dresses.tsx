import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import type { Dress } from '@/lib/dresses';

export function RelatedDresses({ dresses }: { dresses: Dress[] }) {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl lg:text-4xl font-headline text-center mb-8">You Might Also Like</h2>
      <Carousel 
        opts={{ loop: true, align: 'start' }} 
        className="w-full"
      >
        <CarouselContent className="-ml-4">
          {dresses.map((dress) => (
            <CarouselItem key={dress.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
              <div className="p-1">
                <Card className="overflow-hidden border-border/50 group">
                  <CardContent className="flex aspect-[2/3] items-center justify-center p-0 relative">
                    <Image
                      src={dress.images[0].url}
                      alt={dress.images[0].alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={dress.images[0].hint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="absolute bottom-0 left-0 p-4">
                        <h3 className="text-white font-headline text-lg">{dress.name}</h3>
                        <p className="text-primary-foreground/80 text-white/80">{dress.price}</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden sm:flex" />
        <CarouselNext className="hidden sm:flex" />
      </Carousel>
    </div>
  );
}
