import Link from "next/link";
import { BsArrowRight } from "react-icons/bs";
import { RELATED_SERVICES, serviceItem } from "@/content/services";
import type { PageId } from "@/content/routes";

type RelatedServicesProps = {
  /** Stranica na kojoj se blok prikazuje — određuje kurirani popis. */
  current: PageId;
};

/**
 * "Povezane usluge" — interni linkovi među servisnim stranicama s opisnim
 * anchor tekstom. Vizualno prati FAQ sekcije (kicker + hairline redovi).
 */
const RelatedServices = ({ current }: RelatedServicesProps) => {
  const related = RELATED_SERVICES[current];
  if (!related?.length) return null;

  return (
    <section className="pb-24 md:pb-32 bg-white">
      <div className="w-[min(92%,1800px)] mx-auto">
        <div className="mb-6 flex items-center gap-4" aria-hidden="true">
          <span className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
            Povezane usluge
          </span>
          <span className="h-px flex-1 bg-gray-200" />
        </div>

        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-10 md:mb-12">
          Možda vam odgovara i{" "}
          <span className="font-editorial italic font-medium">ovo</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-x-10">
          {related.map((pageId) => {
            const service = serviceItem(pageId);
            return (
              <Link
                key={pageId}
                href={service.link}
                className="group border-t border-gray-200 py-7 block"
              >
                <p className="text-sm text-gray-500">{service.price}</p>
                <h3 className="mt-2 text-xl font-bold text-gray-900 leading-snug group-hover:underline underline-offset-4 decoration-2">
                  {service.title}
                </h3>
                <p className="mt-2 text-gray-500 leading-relaxed">
                  {service.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-gray-900 font-semibold group-hover:gap-3 transition-all">
                  Saznaj više
                  <BsArrowRight aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default RelatedServices;
