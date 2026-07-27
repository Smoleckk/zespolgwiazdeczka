/**
 * 5-ramienna gwiazdka z zaokrąglonymi rogami (motyw marki).
 * Zaokrąglenie uzyskane przez stroke o okrągłych złączeniach w kolorze wypełnienia.
 */
export default function StarIcon({
  className = "h-4 w-4",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3.8l2.35 5.07 5.55.66-4.1 3.8 1.09 5.48L12 16.06l-4.89 2.75 1.09-5.48-4.1-3.8 5.55-.66z" />
    </svg>
  );
}
