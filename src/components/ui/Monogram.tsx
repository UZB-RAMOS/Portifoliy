/**
 * "JG‘" monogrammasi: G harfi orbita kabi J ni o'rab oladi, G‘ dagi tutuq belgisi esa
 * orbitadagi tugun (nuqta) sifatida chizilgan.
 */
export function Monogram({ size = 36, className = '' }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} className={className} aria-hidden="true">
      <path
        d="M37.02 13.07 A17 17 0 1 0 40.74 26.95 H31"
        fill="none"
        stroke="var(--color-accent-2)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M23.5 14 V27.5 a5 5 0 0 1 -10 0" fill="none" stroke="var(--color-accent)" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="40.4" cy="19.6" r="2.5" fill="var(--color-accent)" />
    </svg>
  )
}
