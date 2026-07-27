import { jestPlaceholderem } from "@/data/tresci";

/** Numer telefonu jako link `tel:`; placeholder renderuje się jako zwykły tekst. */
export default function Telefon({
  numer,
  className = "",
}: {
  numer: string;
  className?: string;
}) {
  if (jestPlaceholderem(numer)) {
    return <span className={className}>{numer}</span>;
  }
  return (
    <a
      href={`tel:${numer.replace(/\s/g, "")}`}
      className={`transition-colors hover:text-primary ${className}`}
    >
      {numer}
    </a>
  );
}
