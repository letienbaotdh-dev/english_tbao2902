export function LiquidBackdrop() {
  return (
    <>
      {/* Hidden SVG Optical Specular & Refraction Definitions */}
      <svg
        className="pointer-events-none fixed h-0 w-0 opacity-0"
        aria-hidden="true"
      >
        <defs>
          <filter
            id="liquid-glass-refract"
            x="-10%"
            y="-10%"
            width="120%"
            height="120%"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.018"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feGaussianBlur in="noise" stdDeviation="1.4" result="softNoise" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="softNoise"
              scale="6"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Warm Obsidian / Champagne Ambient Light Field for Glass Refraction */}
      <div
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="ambient-orb-1 absolute -top-36 -left-24 h-[34rem] w-[34rem] rounded-full blur-[110px] opacity-40 dark:opacity-55"
          style={{
            background:
              "radial-gradient(circle, rgba(196,139,82,0.34) 0%, rgba(140,86,44,0.12) 48%, transparent 72%)",
          }}
        />
        <div
          className="ambient-orb-2 absolute top-1/3 -right-28 h-[30rem] w-[30rem] rounded-full blur-[120px] opacity-35 dark:opacity-50"
          style={{
            background:
              "radial-gradient(circle, rgba(212,166,106,0.26) 0%, rgba(122,82,46,0.12) 52%, transparent 74%)",
          }}
        />
        <div
          className="ambient-orb-1 absolute -bottom-40 left-1/4 h-[28rem] w-[36rem] rounded-full blur-[120px] opacity-30 dark:opacity-45"
          style={{
            background:
              "radial-gradient(circle, rgba(164,116,72,0.24) 0%, rgba(74,52,36,0.1) 55%, transparent 76%)",
          }}
        />
        {/* Subtle fine grain texture for luxury editorial tactility */}
        <div
          className="absolute inset-0 opacity-[0.028]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,244,225,0.6) 0.5px, transparent 0.5px)",
            backgroundSize: "24px 24px",
          }}
        />
      </div>
    </>
  )
}
