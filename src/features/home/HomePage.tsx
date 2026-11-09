import { Hero } from './sections/Hero';
import { Inside } from './sections/Inside';
import { Faq, ForYou, Pricing } from './sections/Offer';
import { Plan } from './sections/Plan';
import { Sample } from './sections/Sample';

// Ordem do 06: herói → plano → o que vem → amostra → para quem é → preço → FAQ.
export function HomePage() {
  return (
    <main id="content">
      <Hero />
      <Plan />
      <Inside />
      <Sample />
      <ForYou />
      <Pricing />
      <Faq />
    </main>
  );
}
