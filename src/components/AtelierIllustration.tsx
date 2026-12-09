import { IllustrationVariant } from '../types/store';

interface AtelierIllustrationProps {
  variant: IllustrationVariant;
  colorHex: string;
  colorName: string;
  fabric: string;
}

/**
 * Editorial atelier fashion sketch card used both for secondary boutique items
 * and as a resilient visual fallback container.
 */
export function AtelierIllustration({
  variant,
  colorHex,
  colorName,
  fabric,
}: AtelierIllustrationProps) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#F3EDE7] flex flex-col items-center justify-between p-6 select-none">
      {/* Subtle architectural linen frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 border border-[#E5DDD5]"
      />

      {/* Top fabric swatch & color label */}
      <div className="relative z-10 flex w-full items-center justify-between px-2 pt-1 text-xs text-[#635652]">
        <span className="truncate">{fabric}</span>
        <span className="flex items-center gap-1.5 shrink-0">
          <span>{colorName}</span>
          <span
            className="inline-block h-3 w-3 rounded-full border border-[#261F1D]/15"
            style={{ backgroundColor: colorHex }}
          />
        </span>
      </div>

      {/* Minimalist fashion atelier silhouette */}
      <div className="relative z-10 flex flex-1 items-center justify-center w-full py-4">
        {variant === 'blouse' && (
          <svg
            viewBox="0 0 200 240"
            className="h-56 w-48 text-[#261F1D]"
            fill="none"
            aria-hidden="true"
          >
            {/* Hanger */}
            <path
              d="M100 22 C100 15 107 15 107 20 C107 24 100 26 100 32 L62 50 L138 50 Z"
              stroke="#9E5E5B"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Blouse body */}
            <path
              d="M72 48 L44 64 L32 138 L48 142 L58 88 L56 188 C74 194 126 194 144 188 L142 88 L152 142 L168 138 L156 64 L128 48 C118 58 82 58 72 48 Z"
              fill={colorHex}
              fillOpacity="0.45"
              stroke="#261F1D"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {/* Tie collar bow */}
            <path
              d="M84 52 C88 64 100 68 100 68 C100 68 112 64 116 52 M100 68 L90 98 M100 68 L112 96"
              stroke="#261F1D"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            {/* Center placket */}
            <line
              x1="100"
              y1="68"
              x2="100"
              y2="188"
              stroke="#261F1D"
              strokeWidth="1"
              strokeDasharray="3 4"
            />
          </svg>
        )}

        {variant === 'pants' && (
          <svg
            viewBox="0 0 200 240"
            className="h-56 w-48 text-[#261F1D]"
            fill="none"
            aria-hidden="true"
          >
            {/* Waistband */}
            <rect
              x="64"
              y="36"
              width="72"
              height="14"
              rx="1.5"
              fill={colorHex}
              fillOpacity="0.5"
              stroke="#261F1D"
              strokeWidth="1.5"
            />
            {/* Trousers legs */}
            <path
              d="M64 50 L54 206 L90 206 L100 104 L110 206 L146 206 L136 50 Z"
              fill={colorHex}
              fillOpacity="0.38"
              stroke="#261F1D"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {/* Tailored front creases */}
            <line
              x1="78"
              y1="56"
              x2="72"
              y2="198"
              stroke="#261F1D"
              strokeWidth="1"
              strokeOpacity="0.65"
            />
            <line
              x1="122"
              y1="56"
              x2="128"
              y2="198"
              stroke="#261F1D"
              strokeWidth="1"
              strokeOpacity="0.65"
            />
            {/* Belt clasp detail */}
            <circle cx="100" cy="43" r="2.2" fill="#9E5E5B" />
          </svg>
        )}

        {variant === 'jacket' && (
          <svg
            viewBox="0 0 200 240"
            className="h-56 w-48 text-[#261F1D]"
            fill="none"
            aria-hidden="true"
          >
            {/* Trench / Coat silhouette */}
            <path
              d="M72 34 L40 52 L28 152 L48 156 L58 84 L54 204 L146 204 L142 84 L152 156 L172 152 L160 52 L128 34 L116 42 L84 42 Z"
              fill={colorHex}
              fillOpacity="0.45"
              stroke="#261F1D"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {/* Lapels */}
            <path
              d="M84 42 L74 78 L98 96 L100 44 M116 42 L126 78 L102 96 L100 44"
              stroke="#261F1D"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            {/* Waist tie belt */}
            <path
              d="M55 118 L145 118 M88 118 L80 148 M104 118 L114 146"
              stroke="#9E5E5B"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <rect
              x="92"
              y="113"
              width="16"
              height="10"
              rx="1.5"
              fill="#FAF7F4"
              stroke="#9E5E5B"
              strokeWidth="1.4"
            />
          </svg>
        )}

        {variant === 'dress' && (
          <svg
            viewBox="0 0 200 240"
            className="h-56 w-48 text-[#261F1D]"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M78 36 L68 78 L42 200 C74 210 126 210 158 200 L132 78 L122 36 C112 46 88 46 78 36 Z"
              fill={colorHex}
              fillOpacity="0.42"
              stroke="#261F1D"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M70 84 Q100 90 130 84"
              stroke="#9E5E5B"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        )}
      </div>

      {/* Bottom atelier signature line */}
      <div className="relative z-10 w-full text-center text-[11px] tracking-wide text-[#635652]">
        رسم تخطيطي · أتيليه ليديز ستايل
      </div>
    </div>
  );
}
