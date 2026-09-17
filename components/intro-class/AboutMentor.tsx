import { ASSETS } from '@/lib/intro-class/config';
import type { LandingContent } from '@/lib/intro-class/content';
import { Container, MediaFrame, SectionTitle } from './ui';

export default function AboutMentor({
  content,
}: {
  content: LandingContent['mentor'];
}) {
  return (
    <section
      id="mentor"
      className="scroll-mt-20 border-t border-line/60 bg-ink-900 py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="mx-auto grid max-w-4xl items-center gap-9 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)] sm:gap-12">
          <MediaFrame
            src={ASSETS.mentorPhoto}
            alt={`${content.name} — ${content.designation}`}
            placeholderLabel="Mentor photo — add /public/images/askar-usman.jpg and set ASSETS.mentorPhoto"
            aspect="aspect-[4/5]"
            sizes="(min-width: 640px) 200px, 60vw"
            className="mx-auto w-full max-w-[200px] sm:max-w-none"
          />

          <div>
            <SectionTitle>{content.headline}</SectionTitle>

            <p className="mt-6 text-[1.4rem] font-bold leading-tight text-cream sm:text-2xl">
              {content.name}
            </p>
            <p className="mt-1.5 text-[0.92rem] font-medium text-gold-light sm:text-base">
              {content.designation}
            </p>
            <p className="mt-5 max-w-xl text-[0.98rem] leading-[1.85] text-mist sm:text-[1.02rem]">
              {content.bio}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
