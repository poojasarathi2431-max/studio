import type { Dress } from '@/lib/dresses';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export function DressDetails({ dress }: { dress: Dress }) {
  return (
    <div className="flex flex-col">
      <h1 className="text-4xl lg:text-5xl font-headline text-foreground mb-2">{dress.name}</h1>
      <p className="text-2xl text-muted-foreground font-headline mb-4">{dress.price}</p>
      <p className="text-foreground/80 mb-6 max-w-prose">{dress.description}</p>
      
      <Accordion type="single" collapsible className="w-full" defaultValue="material">
        <AccordionItem value="material">
          <AccordionTrigger>Material</AccordionTrigger>
          <AccordionContent>{dress.details.material}</AccordionContent>
        </AccordionItem>
        <AccordionItem value="design">
          <AccordionTrigger>Design Details</AccordionTrigger>
          <AccordionContent>{dress.details.design}</AccordionContent>
        </AccordionItem>
        <AccordionItem value="care">
          <AccordionTrigger>Care Instructions</AccordionTrigger>
          <AccordionContent>{dress.details.care}</AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
