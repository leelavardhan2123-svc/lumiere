import { forwardRef, useRef, type ButtonHTMLAttributes, type MouseEvent } from 'react';

interface GoldButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'solid' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

/**
 * The signature CTA. Subtle magnetic pull on fine pointers,
 * graceful by keyboard, fully theme-aware.
 */
const GoldButton = forwardRef<HTMLButtonElement, GoldButtonProps>(function GoldButton(
  { variant = 'solid', size = 'md', className = '', children, onMouseMove, onMouseLeave, ...rest },
  ref
) {
  const localRef = useRef<HTMLButtonElement | null>(null);

  const handleMove = (e: MouseEvent<HTMLButtonElement>) => {
    onMouseMove?.(e);
    if (window.matchMedia('(pointer: fine)').matches && localRef.current) {
      const rect = localRef.current.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) / rect.width;
      const dy = (e.clientY - (rect.top + rect.height / 2)) / rect.height;
      localRef.current.style.transform = `translate(${dx * 8}px, ${dy * 6}px)`;
    }
  };

  const handleLeave = (e: MouseEvent<HTMLButtonElement>) => {
    onMouseLeave?.(e);
    if (localRef.current) localRef.current.style.transform = '';
  };

  const sizeClass =
    size === 'sm'
      ? 'px-6 py-3 text-[0.64rem]'
      : size === 'lg'
        ? 'px-10 py-5 text-[0.78rem]'
        : '';

  const base = variant === 'solid' ? 'btn-gold' : 'btn-outline';

  return (
    <button
      ref={(node) => {
        localRef.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      className={`${base} ${sizeClass} ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      {...rest}
    >
      {children}
    </button>
  );
});

export default GoldButton;
