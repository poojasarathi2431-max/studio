import { mainDress, relatedDresses } from '@/lib/dresses';
import Header from '@/components/header';
import { DressImageGallery } from '@/components/dress-image-gallery';
import { DressDetails } from '@/components/dress-details';
import { StyleSuggestions } from '@/components/style-suggestions';
import { RelatedDresses } from '@/components/related-dresses';

export default function Home() {
  const dressDetailsForAI = `
    Name: ${mainDress.name}
    Description: ${mainDress.description}
    Material: ${mainDress.details.material}
    Design: ${mainDress.details.design}
  `;

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 lg:gap-x-16 gap-y-12 animate-fade-in">
          <DressImageGallery dress={mainDress} />
          <div className="flex flex-col gap-10">
            <DressDetails dress={mainDress} />
            <StyleSuggestions dressDetails={dressDetailsForAI} />
          </div>
        </div>
      </main>
      <section className="py-16 bg-secondary/30">
        <RelatedDresses dresses={relatedDresses} />
      </section>
    </div>
  );
}
