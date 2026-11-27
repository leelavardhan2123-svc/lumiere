import { Sparkles } from 'lucide-react';
import { useDiscovery } from '@/context/DiscoveryContext';
import Modal from '@/components/ui/Modal';
import GoldButton from '@/components/ui/GoldButton';

/** Shown when every single hidden thing has been found. */
export default function CelebrationModal() {
  const { celebration, dismissCelebration, total } = useDiscovery();

  return (
    <Modal
      open={celebration}
      onClose={dismissCelebration}
      label="Every discovery found"
      maxWidth="max-w-lg"
    >
      <div className="flex flex-col items-center gap-6 py-3 text-center">
        <span className="relative flex h-20 w-20 items-center justify-center" aria-hidden>
          <span className="absolute inset-0 animate-pulse-soft rounded-full bg-gold/20 blur-xl" />
          <Sparkles className="relative h-12 w-12 text-[var(--gold)]" strokeWidth={1.1} />
        </span>

        <p className="eyebrow">Every little thing, found</p>
        <h2 className="gold-text font-display text-[clamp(1.8rem,5vw,2.8rem)] leading-tight">
          YOU EXPLORED THE WHOLE LITTLE WORLD.
        </h2>
        <p className="max-w-md font-serif text-lg italic leading-relaxed text-[var(--text-dim)]">
          All {total} discoveries — every heart, every note, every quiet surprise. That is exactly
          the kind of person you are.
        </p>
        <div className="hairline max-w-[10rem]" />
        <p className="font-hand text-xl text-[var(--gold)]">
          Nothing in this world was made by accident.
        </p>
        <GoldButton onClick={dismissCelebration}>Keep exploring</GoldButton>
      </div>
    </Modal>
  );
}
