import Image from 'next/image';
import type { LandingContent } from '@/lib/intro-class/content';
import { Container, SectionTitle } from './ui';

export default function Testimonials({
  content,
}: {
  content: LandingContent['testimonials'];
}) {
  return (
    <section
      id="testimonials"
      className="border-t border-line/60 bg-ink-950 py-16 sm:py-20 lg:py-24"
    >
      <Container>

        {/* SECTION TITLE */}
        <div className="mx-auto max-w-5xl text-center">
          <SectionTitle>{content.headline}</SectionTitle>
        </div>

        {/* TESTIMONIAL CARDS */}
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 sm:mt-12 sm:grid-cols-2 lg:gap-8">
          {content.items.map((item, index) => (
            <div
              key={item.portrait || index}
              className="overflow-hidden rounded-2xl border border-line/70 bg-ink-900"
            >
              <Image
                src={item.portrait}
                alt="AI Money testimonial"
                width={1080}
                height={1080}
                className="block h-auto w-full"
                priority={index < 2}
              />
            </div>
          ))}
        </div>

      </Container>
    </section>
  );
}