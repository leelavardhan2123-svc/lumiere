import { motion } from 'framer-motion';

interface GrandLineSceneProps {
  className?: string;
}

const WAVE_PATH =
  'M0 40 C 75 18, 150 18, 225 40 S 375 62, 450 40 S 600 18, 675 40 S 825 62, 900 40 S 1050 18, 1125 40 S 1275 62, 1350 40 S 1500 18, 1575 40 L 1575 140 L 0 140 Z';

const SECONDARY_WAVE =
  'M0 52 C 90 34, 180 34, 270 52 S 450 70, 540 52 S 720 34, 810 52 S 990 70, 1080 52 S 1260 34, 1350 52 S 1530 70, 1620 52 L 1620 150 L 0 150 Z';

/**
 * GRAND LINE SCENE — original animated open-sea artwork.
 * A ship on a sunset sea, drawn entirely in SVG and animated with CSS.
 * Stands in for the empty countdown slot; no photographic assets needed.
 */
export default function GrandLineScene({ className = '' }: GrandLineSceneProps) {
  return (
    <div
      data-theme="dark"
      className={`relative isolate min-h-[22rem] overflow-hidden rounded-3xl sm:min-h-[28rem] ${className}`}
      role="img"
      aria-label="An animated ship sailing across a sunset sea"
    >
      {/* sky */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #1b1230 0%, #3a1c33 34%, #542a39 58%, #8a4a4a 76%, #d8a7ad 92%, #d8bd8a 100%)',
        }}
      />

      {/* sun */}
      <svg
        aria-hidden
        className="absolute left-1/2 top-[52%] h-40 w-40 -translate-x-1/2 -translate-y-1/2 sm:h-52 sm:w-52"
        viewBox="0 0 200 200"
        fill="none"
      >
        <circle className="gls-sun" cx="100" cy="100" r="54" fill="#f0dfb8" opacity="0.95" />
        <circle cx="100" cy="100" r="76" fill="#d8bd8a" opacity="0.22" />
        <circle cx="100" cy="100" r="96" fill="#d8a7ad" opacity="0.12" />
      </svg>

      {/* drifting clouds */}
      <svg
        aria-hidden
        className="absolute inset-x-0 top-0 h-1/2 w-full"
        viewBox="0 0 800 300"
        preserveAspectRatio="none"
        fill="none"
      >
        <g className="gls-cloud" style={{ '--gls-dur': '52s' } as React.CSSProperties} opacity="0.5">
          <ellipse cx="150" cy="70" rx="86" ry="20" fill="#b9acd4" opacity="0.35" />
          <ellipse cx="210" cy="58" rx="56" ry="16" fill="#f0dfb8" opacity="0.28" />
        </g>
        <g className="gls-cloud" style={{ '--gls-dur': '68s', animationDirection: 'alternate-reverse' } as React.CSSProperties} opacity="0.45">
          <ellipse cx="620" cy="96" rx="98" ry="22" fill="#d8a7ad" opacity="0.34" />
          <ellipse cx="560" cy="84" rx="58" ry="15" fill="#f0dfb8" opacity="0.24" />
        </g>
      </svg>

      {/* seagulls */}
      <svg
        aria-hidden
        className="absolute inset-x-0 top-[26%] h-24 w-full"
        viewBox="0 0 800 100"
        preserveAspectRatio="none"
        fill="none"
        stroke="#2a1c2e"
        strokeWidth="2.4"
        strokeLinecap="round"
      >
        <g className="gls-gull" style={{ '--gls-dur': '19s' } as React.CSSProperties}>
          <path d="M150 40 q10 -9 20 0 q10 -9 20 0" />
        </g>
        <g
          className="gls-gull"
          style={{ '--gls-dur': '26s', animationDelay: '-6s' } as React.CSSProperties}
        >
          <path d="M420 26 q8 -7 16 0 q8 -7 16 0" />
        </g>
        <g
          className="gls-gull"
          style={{ '--gls-dur': '31s', animationDelay: '-13s' } as React.CSSProperties}
        >
          <path d="M640 56 q9 -8 18 0 q9 -8 18 0" />
        </g>
      </svg>

      {/* the ship */}
      <svg
        aria-hidden
        className="absolute left-1/2 top-[46%] w-[62%] max-w-[340px] -translate-x-1/2 sm:w-[46%]"
        viewBox="0 0 320 260"
        fill="none"
      >
        <g className="gls-rock">
          {/* mast + sails */}
          <rect x="158" y="26" width="4" height="150" rx="2" fill="#3d2b22" />

          <motion.path
            d="M162 44 C 196 54, 214 78, 210 108 L 162 118 Z"
            fill="#f7f1e8"
            opacity="0.94"
            initial={{ d: 'M162 44 C 196 54, 214 78, 210 108 L 162 118 Z' }}
            animate={{ d: 'M162 44 C 202 56, 218 80, 212 110 L 162 118 Z' }}
            transition={{ duration: 3.4, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
          />
          <motion.path
            d="M158 44 C 124 54, 106 78, 110 108 L 158 118 Z"
            fill="#efe4d2"
            opacity="0.9"
            initial={{ d: 'M158 44 C 124 54, 106 78, 110 108 L 158 118 Z' }}
            animate={{ d: 'M158 44 C 118 56, 102 80, 108 110 L 158 118 Z' }}
            transition={{ duration: 3.4, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut', delay: 0.25 }}
          />
          <motion.path
            d="M162 128 C 190 136, 204 156, 200 180 L 162 188 Z"
            fill="#f2e9db"
            opacity="0.86"
            initial={{ d: 'M162 128 C 190 136, 204 156, 200 180 L 162 188 Z' }}
            animate={{ d: 'M162 128 C 196 138, 208 158, 202 182 L 162 188 Z' }}
            transition={{ duration: 3.4, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut', delay: 0.5 }}
          />

          {/* pennant */}
          <motion.path
            d="M162 26 L 196 33 L 162 41 Z"
            fill="#d8a7ad"
            animate={{ d: ['M162 26 L 196 33 L 162 41 Z', 'M162 26 L 202 33 L 162 41 Z', 'M162 26 L 196 33 L 162 41 Z'] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* hull */}
          <path
            d="M76 176 L 244 176 C 234 214, 214 236, 160 236 C 106 236, 86 214, 76 176 Z"
            fill="#3d2b22"
          />
          <path d="M76 176 L 244 176 L 238 188 L 82 188 Z" fill="#d8bd8a" opacity="0.85" />
          <path
            d="M92 196 C 118 214, 202 214, 228 196"
            stroke="#d8a7ad"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.7"
          />

          {/* straw hat on the stern — a quiet nod */}
          <ellipse cx="112" cy="170" rx="26" ry="7" fill="#f0dfb8" />
          <path d="M96 170 C 96 156, 128 156, 128 170 Z" fill="#f0dfb8" />
          <path d="M96 169 L 128 169 L 128 173 L 96 173 Z" fill="#542a39" opacity="0.8" />

          {/* wake */}
          <path
            d="M64 232 C 96 246, 224 246, 256 232"
            stroke="#f7f1e8"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.45"
          />
        </g>
      </svg>

      {/* foreground sea — three drifting wave layers */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[46%]">
        <svg
          className="gls-wave absolute inset-x-0 bottom-[64px] h-40 w-[200%]"
          style={{ '--gls-dur': '17s' } as React.CSSProperties}
          viewBox="0 0 1600 140"
          preserveAspectRatio="none"
        >
          <path d={WAVE_PATH} fill="#2c3f6b" opacity="0.55" />
        </svg>

        <svg
          className="gls-wave absolute inset-x-0 bottom-[24px] h-44 w-[200%]"
          style={{ '--gls-dur': '12s' } as React.CSSProperties}
          viewBox="0 0 1650 150"
          preserveAspectRatio="none"
        >
          <path d={SECONDARY_WAVE} fill="#1d2c50" opacity="0.8" />
        </svg>

        <svg
          className="gls-wave absolute inset-x-0 bottom-[-40px] h-52 w-[200%]"
          style={{ '--gls-dur': '8s' } as React.CSSProperties}
          viewBox="0 0 1600 160"
          preserveAspectRatio="none"
        >
          <path d={WAVE_PATH} fill="#141d38" />
        </svg>

        {/* sun glitter on the water */}
        <svg
          className="glsglint absolute inset-0 h-full w-full"
          viewBox="0 0 800 300"
          preserveAspectRatio="none"
          fill="#f0dfb8"
        >
          <rect className="gls-glint" x="386" y="44" width="28" height="3" rx="1.5" opacity="0.7" />
          <rect
            className="gls-glint"
            style={{ '--gls-dur': '4.4s', animationDelay: '0.6s' } as React.CSSProperties}
            x="356"
            y="82"
            width="42"
            height="3"
            rx="1.5"
            opacity="0.5"
          />
          <rect
            className="gls-glint"
            style={{ '--gls-dur': '5.2s', animationDelay: '1.4s' } as React.CSSProperties}
            x="418"
            y="124"
            width="54"
            height="3"
            rx="1.5"
            opacity="0.42"
          />
          <rect
            className="gls-glint"
            style={{ '--gls-dur': '3.8s', animationDelay: '2.1s' } as React.CSSProperties}
            x="332"
            y="166"
            width="36"
            height="3"
            rx="1.5"
            opacity="0.34"
          />
        </svg>
      </div>

      {/* bottom fade into the page */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-24"
        style={{ background: 'linear-gradient(180deg, transparent, rgba(11,9,16,0.55))' }}
      />
    </div>
  );
}
