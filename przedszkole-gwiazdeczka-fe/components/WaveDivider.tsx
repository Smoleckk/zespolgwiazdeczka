/**
 * Falujący separator sekcji („Soft Wave", niska amplituda).
 * `fill` = kolor sekcji, w którą fala przechodzi (domyślnie kremowe tło).
 * Umieszczaj na końcu sekcji poprzedzającej; `flip` odwraca falę pionowo.
 */
export default function WaveDivider({
  fill = "var(--color-bg-soft)",
  flip = false,
  className = "",
}: {
  fill?: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <div aria-hidden="true" className={className}>
      <svg
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
        className={`block h-10 w-full md:h-14 ${flip ? "rotate-180" : ""}`}
      >
        <path
          fill={fill}
          d="M0,32 C150,52 300,12 450,24 C600,36 750,56 900,44 C1050,32 1150,20 1200,28 L1200,60 L0,60 Z"
        />
      </svg>
    </div>
  );
}
