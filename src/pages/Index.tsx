import { useSeoMeta } from '@unhead/react';
import {
  Podcast,
  Bitcoin,
  Video,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DonateDialog } from '@/components/DonateDialog';
import { TopSupporters } from '@/components/TopSupporters';

const SHOW_START_DATE = new Date('2018-08-27T00:00:00Z');

function getElapsedYearsAndMonths(startDate: Date, now: Date = new Date()) {
  let years = now.getUTCFullYear() - startDate.getUTCFullYear();
  let months = now.getUTCMonth() - startDate.getUTCMonth();

  if (now.getUTCDate() < startDate.getUTCDate()) {
    months -= 1;
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  return {
    years: Math.max(0, years),
    months: Math.max(0, months),
  };
}

const LINKS = {
  podcast: 'https://www.fountain.fm/show/VDaMppQRUBZioj2XkaLn',
  nostrFeed: 'https://primal.net/rhr',
  thomasX: 'https://x.com/tpacchia',
  martyX: 'https://x.com/martybent',
  stream: 'https://rhr.tv/stream',
  youtube: 'https://www.youtube.com/@TFTC/',
  logo: '/rhrb.webp',
};

function HeroSection() {
  const { years, months } = getElapsedYearsAndMonths(SHOW_START_DATE);

  return (
    <section className="relative flex flex-col items-center justify-center px-6 py-20 sm:py-28 lg:py-32">
      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center">
        {/* Small label */}
        <div className="animate-fade-in-up mb-10 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.25em] text-muted-foreground/70">
          <span className="h-px w-8 bg-border" />
          <span>Est. 2018</span>
          <span className="h-px w-8 bg-border" />
        </div>

        {/* Logo */}
        <div className="animate-fade-in-up animation-delay-100 mb-10">
          <img
            src={LINKS.logo}
            alt="Rabbit Hole Recap"
            className="h-28 w-28 rounded-full object-cover ring-1 ring-border sm:h-32 sm:w-32"
          />
        </div>

        {/* Title */}
        <h1 className="serif animate-fade-in-up animation-delay-200 mb-5 text-4xl font-normal leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          Rabbit Hole<br />
          <span className="italic accent-text">Recap</span>
        </h1>

        {/* Tagline */}
        <p className="animate-fade-in-up animation-delay-300 mb-8 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
          Bitcoin &amp; freedom tech, weekly. Hosted by{' '}
          <a
            href={LINKS.thomasX}
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground underline decoration-border decoration-1 underline-offset-4 transition-colors hover:decoration-foreground"
          >
            Thomas Paccia
          </a>{' '}
          &amp;{' '}
          <a
            href={LINKS.martyX}
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground underline decoration-border decoration-1 underline-offset-4 transition-colors hover:decoration-foreground"
          >
            Marty Bent
          </a>
          .
        </p>

        {/* Running time badge */}
        <div className="animate-fade-in-up animation-delay-400 mb-10 inline-flex items-center gap-2 rounded-none border border-[hsl(var(--accent))]/50 bg-card/60 px-3.5 py-1.5 text-xs tracking-wide text-[hsl(var(--accent))] backdrop-blur">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[hsl(var(--accent))] opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[hsl(var(--accent))]" />
          </span>
          <span>
            <span className="font-bold tabular-nums">{years}</span>{' '}
            {years === 1 ? 'year' : 'years'}
            {months > 0 && (
              <>
                , <span className="font-bold tabular-nums">{months}</span>{' '}
                {months === 1 ? 'month' : 'months'}
              </>
            )}
          </span>
        </div>

        {/* Primary actions */}
        <div className="animate-fade-in-up animation-delay-400 mb-10 flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
          <DonateDialog>
            <Button
              size="lg"
              className="h-11 w-auto rounded-none bg-[hsl(var(--accent))] px-7 text-sm font-medium text-[hsl(var(--accent-foreground))] transition-colors hover:bg-[hsl(var(--accent))]/90"
            >
              <Bitcoin className="mr-2 h-4 w-4" strokeWidth={1.75} />
              Support with Bitcoin
            </Button>
          </DonateDialog>
          <Button
            asChild
            size="lg"
            className="h-11 w-auto rounded-none border border-white bg-white px-7 text-sm font-medium text-black transition-colors hover:bg-white/90 hover:text-black"
          >
            <a href={LINKS.podcast} target="_blank" rel="noopener noreferrer">
              <Podcast className="mr-2 h-4 w-4" strokeWidth={1.75} />
              Listen to podcast
            </a>
          </Button>
        </div>

        {/* Top supporters */}
        <div className="animate-fade-in-up animation-delay-500 mb-10 w-full">
          <TopSupporters />
        </div>

        <QuickLinks />
      </div>
    </section>
  );
}

function QuickLinks() {
  return (
    <div className="animate-fade-in-up animation-delay-500 flex w-full items-center justify-center">
      <a
        href={LINKS.youtube}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex h-11 items-center gap-2.5 rounded-none border border-[hsl(var(--accent))] bg-[hsl(var(--accent))] px-7 text-sm font-medium text-[hsl(var(--accent-foreground))] transition-all duration-200 hover:bg-[hsl(var(--accent))]/90"
      >
        <Video
          className="h-4 w-4 text-[hsl(var(--accent-foreground))]"
          strokeWidth={1.75}
        />
        YouTube
      </a>
    </div>
  );
}

function Footer() {
  return (
    <footer className="mt-16 border-t border-border/60 px-6 py-10">
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
        <div className="flex items-center gap-3">
          <img
            src={LINKS.logo}
            alt="Rabbit Hole Recap"
            className="h-7 w-7 rounded-full object-cover ring-1 ring-border"
          />
          <span className="serif text-sm tracking-tight text-foreground/90">rhr.tv</span>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
          <a
            href={LINKS.podcast}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            Podcast
          </a>
          <a
            href={LINKS.nostrFeed}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            Nostr
          </a>
          <a
            href={LINKS.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            YouTube
          </a>
          <DonateDialog className="inline">
            <button className="cursor-pointer transition-colors hover:text-foreground">
              Donate
            </button>
          </DonateDialog>
        </nav>

        <div className="text-[11px] text-muted-foreground/50">
          Vibed with{' '}
          <a
            href="https://shakespeare.diy"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            Shakespeare
          </a>
        </div>
      </div>
    </footer>
  );
}

const Index = () => {
  useSeoMeta({
    title: 'Rabbit Hole Recap — Bitcoin & Freedom Tech, Weekly',
    description: 'Weekly Bitcoin & freedom tech podcast since 2018. Hosted by Thomas Paccia & Marty Bent.',
    ogSiteName: 'Rabbit Hole Recap',
    ogUrl: 'https://rhr.tv/',
    ogTitle: 'Rabbit Hole Recap — Bitcoin & Freedom Tech, Weekly',
    ogDescription: 'Weekly Bitcoin & freedom tech podcast since 2018. Hosted by Thomas Paccia & Marty Bent.',
    ogImage: 'https://rhr.tv/og-image.png',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: 'Rabbit Hole Recap — Bitcoin & freedom tech, weekly. Hosted by Thomas Paccia & Marty Bent.',
    ogType: 'website',
    twitterCard: 'summary_large_image',
    twitterTitle: 'Rabbit Hole Recap — Bitcoin & Freedom Tech, Weekly',
    twitterDescription: 'Weekly Bitcoin & freedom tech podcast since 2018. Hosted by Thomas Paccia & Marty Bent.',
    twitterImage: 'https://rhr.tv/og-image.png',
    twitterImageAlt: 'Rabbit Hole Recap — Bitcoin & freedom tech, weekly. Hosted by Thomas Paccia & Marty Bent.',
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <HeroSection />
      <Footer />
    </div>
  );
};

export default Index;
