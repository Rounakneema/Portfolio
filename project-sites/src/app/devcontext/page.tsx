import { ProjectJsonLd } from '@/components/ProjectJsonLd';
import { DevContextHero } from '@/components/devcontext/DevContextHero';
import { DevContextWorkflow } from '@/components/devcontext/DevContextWorkflow';
import { productMetadata } from '@/lib/product-metadata';
import { ProductShowcase } from '@/components/ProductShowcase';

export const metadata = productMetadata('devcontext');

export default function DevContextPage() {
  return (
    <main className="min-h-screen bg-[#f7f5ee] text-[#18181b] font-sans selection:bg-[#1d4ed8] selection:text-white overflow-x-hidden">
      <ProjectJsonLd slug="devcontext" />
      <DevContextHero />
      <DevContextWorkflow />
      <ProductShowcase slug="devcontext" />
    </main>
  );
}
