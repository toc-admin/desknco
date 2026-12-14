import Link from "next/link";

export type Crumb = {
  name: string;
  /** Bez href = trenutna stranica (zadnja mrvica). */
  href?: string;
};

type BreadcrumbsProps = {
  items: Crumb[];
  /** "dark" za hero sekcije s tamnom pozadinom, "light" za bijele stranice. */
  variant?: "light" | "dark";
  /** Za centrirane heroje (o-nama, kontakt). */
  centered?: boolean;
  className?: string;
};

/**
 * Vidljive mrvice — par breadcrumbJsonLd-u (labele moraju ostati usklađene
 * s onima u page.tsx datotekama pod app/(site)/).
 */
const Breadcrumbs = ({
  items,
  variant = "light",
  centered = false,
  className = "",
}: BreadcrumbsProps) => {
  const link =
    variant === "dark"
      ? "text-white/60 hover:text-white"
      : "text-gray-500 hover:text-gray-900";
  const current = variant === "dark" ? "text-white/80" : "text-gray-900";
  const separator = variant === "dark" ? "text-white/30" : "text-gray-300";

  return (
    <nav aria-label="Navigacijski put" className={className}>
      <ol
        className={`flex flex-wrap items-center gap-2 text-[13px] ${centered ? "justify-center" : ""}`}
      >
        {items.map((item, index) => (
          <li key={item.name} className="flex items-center gap-2">
            {index > 0 && (
              <span className={separator} aria-hidden="true">
                /
              </span>
            )}
            {item.href ? (
              <Link href={item.href} className={`${link} transition-colors`}>
                {item.name}
              </Link>
            ) : (
              <span className={current} aria-current="page">
                {item.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
