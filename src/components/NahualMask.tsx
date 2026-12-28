// Ilustración propia: una máscara de jaguar con granos de café como ojos.
export default function NahualMask({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true">
      <path
        d="M60 40 L145 92 Q200 74 255 92 L340 40 L352 190 Q352 310 200 372 Q48 310 48 190 Z"
        fill="#f5ab1e"
      />
      <path d="M82 78 L126 106 L88 140 Z M318 78 L274 106 L312 140 Z" fill="#ad2331" />
      <path d="M200 92 L222 138 L200 176 L178 138 Z" fill="#12322b" />
      <g fill="#12322b">
        <ellipse cx="132" cy="196" rx="40" ry="27" transform="rotate(16 132 196)" />
        <ellipse cx="268" cy="196" rx="40" ry="27" transform="rotate(-16 268 196)" />
        <path d="M168 246 H232 L200 280 Z" />
        <circle cx="92" cy="250" r="9" />
        <circle cx="116" cy="272" r="9" />
        <circle cx="92" cy="286" r="7" />
        <circle cx="308" cy="250" r="9" />
        <circle cx="284" cy="272" r="9" />
        <circle cx="308" cy="286" r="7" />
      </g>
      <g fill="none" strokeLinecap="round">
        <path
          d="M98 186 Q122 210 134 194 T167 206 M302 186 Q278 210 266 194 T233 206"
          stroke="#f5ab1e"
          strokeWidth="6"
        />
        <path
          d="M200 280 V300 M200 300 Q178 326 152 306 M200 300 Q222 326 248 306"
          stroke="#12322b"
          strokeWidth="9"
        />
      </g>
    </svg>
  );
}
