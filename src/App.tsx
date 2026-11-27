import { AnimatePresence, motion } from 'framer-motion';
import { useAccess } from '@/context/AccessContext';
import Grain from '@/components/ui/Grain';
import Section from '@/components/ui/Section';
import Gate from '@/components/Gate/Gate';
import Navbar from '@/components/Layout/Navbar';
import Footer from '@/components/Layout/Footer';
import DiscoveryDock from '@/components/Layout/DiscoveryDock';
import CelebrationModal from '@/components/Layout/CelebrationModal';
import Hero from '@/components/Home/Hero';
import PersonalUniverse from '@/components/Universe/PersonalUniverse';
import FeaturedFrame from '@/components/Gallery/FeaturedFrame';
import HerWorld from '@/components/Gallery/HerWorld';
import GalleryCollections from '@/components/Gallery/GalleryCollections';
import PhotoSlideshow from '@/components/Gallery/PhotoSlideshow';
import RandomMoment from '@/components/Gallery/RandomMoment';
import TheStory from '@/components/Story/TheStory';
import Scrapbook from '@/components/Story/Scrapbook';
import LittleThings from '@/components/LittleThings/LittleThings';
import MemoryJar from '@/components/LittleThings/MemoryJar';
import Constellation from '@/components/LittleThings/Constellation';
import Compliments from '@/components/LittleThings/Compliments';
import WallOfAppreciation from '@/components/LittleThings/WallOfAppreciation';
import TheLetter from '@/components/Letter/TheLetter';
import BirthdayUniverse from '@/components/Birthday/BirthdayUniverse';
import BirthdayCountdown from '@/components/Birthday/BirthdayCountdown';
import BirthdayCake from '@/components/Birthday/BirthdayCake';
import Wishes from '@/components/Birthday/Wishes';
import Adventure from '@/components/Secrets/Adventure';
import SecretPhoto from '@/components/Secrets/SecretPhoto';
import HiddenStar from '@/components/Secrets/HiddenStar';
import Treasure from '@/components/Secrets/Treasure';
import SecretRoom from '@/components/Secrets/SecretRoom';
import Heart from '@/components/Secrets/Heart';
import Reveal from '@/components/ui/Reveal';
import { secretRoom } from '@/data/secrets';

function World() {
  return (
    <>
      <Navbar />

      <main>
        {/* 01 — HOME */}
        <section id="home" className="relative scroll-mt-24">
          <Hero />
        </section>

        {/* 02 — HER WORLD */}
        <section id="her-world" className="relative scroll-mt-24">
          <PersonalUniverse />

          <div className="section-pad space-y-16 sm:space-y-24">
            <div className="relative">
              <FeaturedFrame />
              <Heart
                id="heart-3"
                hint="near the featured frame"
                className="absolute right-7 top-1 sm:right-12"
              />
            </div>
            <HerWorld />
            <GalleryCollections />
            <PhotoSlideshow />
            <RandomMoment />
          </div>
        </section>

        {/* 03 — THE STORY */}
        <section id="the-story" className="section-pad relative scroll-mt-24">
          <TheStory />
          <div className="mt-20 sm:mt-28">
            <Scrapbook />
          </div>
        </section>

        {/* 04 — LITTLE THINGS */}
        <section id="little-things" className="relative scroll-mt-24">
          <div className="section-pad">
            <LittleThings />
          </div>

          <div className="section-pad border-y border-[var(--border-soft)] bg-soft/50">
            <MemoryJar />
          </div>

          <div className="section-pad">
            <Constellation />
          </div>

          <div className="section-pad border-t border-[var(--border-soft)]">
            <Compliments />
          </div>

          <WallOfAppreciation />
        </section>

        {/* 05 — THE LETTER */}
        <section id="the-letter" className="section-pad relative scroll-mt-24">
          <TheLetter />
        </section>

        {/* 06 — BIRTHDAY MAGIC */}
        <section id="birthday-magic" className="relative scroll-mt-24">
          <BirthdayUniverse />

          <div className="space-y-20 pb-24 pt-16 sm:space-y-28 sm:pb-32 sm:pt-20">
            <BirthdayCountdown />
            <BirthdayCake />
            <Wishes />
          </div>
        </section>

        {/* 07 — SECRET SURPRISE */}
        <Section
          id="secret-surprise"
          eyebrow="Secret Surprise"
          title="A Few Things Meant Only For You."
          subtitle="Hidden hearts, quiet notes, a locked frame, and one last box. There is no hurry — this corner will wait for you."
          className="section-pad relative scroll-mt-24 border-t border-[var(--border-soft)] bg-soft/40"
        >
          <div className="mt-14 space-y-24 sm:mt-20 sm:space-y-32">
            <Adventure />

            <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
              <div className="max-w-md">
                <Reveal>
                  <p className="eyebrow">The Secret Frame</p>
                </Reveal>
                <Reveal delay={0.08}>
                  <h3 className="mt-5 font-display text-[clamp(1.8rem,4vw,3rem)] leading-[1.1] tracking-[0.02em]">
                    A Picture Kept For Later.
                  </h3>
                </Reveal>
                <Reveal delay={0.14}>
                  <p className="mt-5 font-serif text-base leading-relaxed text-[var(--text-dim)] sm:text-lg">
                    Not everything in this little world is meant to be seen right away. Some
                    things wait until someone is curious enough to look.
                  </p>
                </Reveal>
                <Reveal delay={0.2}>
                  <p className="mt-4 font-serif text-base italic leading-relaxed text-[var(--text-faint)]">
                    Go on. The frame has been waiting for you.
                  </p>
                </Reveal>
              </div>

              <SecretPhoto />
            </div>

            <div className="flex flex-col items-center gap-3 text-center">
              <HiddenStar />
              <p className="font-serif text-sm italic text-[var(--text-faint)]">
                A tiny star is hiding somewhere in this little world.
              </p>
            </div>

            <Treasure />

            <div className="mx-auto max-w-3xl px-6">
              <div className="glass relative flex flex-col items-center gap-6 rounded-3xl px-7 py-10 text-center sm:flex-row sm:justify-between sm:px-10 sm:text-left">
                <div>
                  <p className="eyebrow">The Secret Room</p>
                  <p className="mt-4 max-w-md font-serif text-lg italic leading-relaxed text-[var(--text-dim)]">
                    {secretRoom.entryHint} Some places only open for the right person.
                  </p>
                </div>
                <SecretRoom />
              </div>
            </div>
          </div>
        </Section>
      </main>

      <Footer />
      <DiscoveryDock />
      <CelebrationModal />
    </>
  );
}

export default function App() {
  const { unlocked } = useAccess();

  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <Grain />
      <AnimatePresence mode="wait">
        {!unlocked ? (
          <motion.div
            key="gate"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Gate />
          </motion.div>
        ) : (
          <motion.div
            key="world"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            <World />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
