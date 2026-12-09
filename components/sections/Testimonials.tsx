import { GOOGLE_RATING, testimonials } from "@/content/testimonials";

/**
 * Editorial sekcija recenzija: jedan veliki stvarni citat (Google recenzija)
 * + rating badge s linkom na Google profil. Server komponenta, bez animacija.
 */
const Testimonials = () => {
  const featured = testimonials[0];

  return (
    <section className="bg-white py-24 md:py-32">
      <div className="w-[min(92%,1800px)] mx-auto">
        <div className="mb-6 flex items-center gap-4" aria-hidden="true">
          <span className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
            Recenzije
          </span>
          <span className="h-px flex-1 bg-gray-200" />
        </div>

        <div className="grid lg:grid-cols-[3fr_1fr] gap-12 lg:gap-24 items-start">
          <figure>
            <blockquote className="text-2xl md:text-4xl font-light leading-snug text-gray-900 max-w-4xl">
              „{featured.quote}“
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-3 text-sm">
              <span
                className="text-amber-500 tracking-[0.1em]"
                aria-label={`Ocjena ${featured.rating} od 5`}
              >
                ★★★★★
              </span>
              <span className="font-semibold text-gray-900">
                {featured.author}
              </span>
              <span className="text-gray-400">— {featured.source}</span>
            </figcaption>
          </figure>

          <div className="lg:border-l lg:border-gray-200 lg:pl-10">
            <p className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight">
              {GOOGLE_RATING.score}
              <span className="text-xl text-gray-400 font-normal"> / 5</span>
            </p>
            <p className="mt-2 text-sm text-gray-500">
              na Googleu · {GOOGLE_RATING.count} recenzija
            </p>
            <a
              href={GOOGLE_RATING.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block text-sm font-semibold text-gray-900 underline underline-offset-4 decoration-gray-300 hover:decoration-gray-900 transition-colors"
            >
              Pogledaj sve recenzije →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
