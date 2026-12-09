import { testimonials } from "@/content/testimonials";

export type ProofItem = {
  title: string;
  description: string;
};

type LpProofProps = {
  items: ProofItem[];
};

/** Prve dvije rečenice stvarnog citata — bez izmišljanja, samo skraćeno. */
function shortQuote(quote: string): string {
  const sentences = quote.match(/[^.!?]+[.!?]+/g);
  if (!sentences || sentences.length === 0) return quote;
  return sentences
    .slice(0, 2)
    .map((s) => s.trim())
    .join(" ");
}

/**
 * Dokazni blok: 3 tipografske kartice + skraćeni stvarni citat s Googlea.
 */
const LpProof = ({ items }: LpProofProps) => {
  const testimonial = testimonials[0];

  return (
    <section className="bg-white py-16 md:py-20">
      <div className="w-[min(92%,1800px)] mx-auto">
        <div className="grid md:grid-cols-3 gap-10 md:gap-8">
          {items.map((item) => (
            <div key={item.title} className="border-t border-black/10 pt-5">
              <p className="text-2xl md:text-3xl font-bold text-gray-900">
                {item.title}
              </p>
              <p className="mt-2 text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>

        <figure className="mt-14 md:mt-16 max-w-3xl">
          <p
            className="text-sm tracking-[0.2em] text-cta-color"
            aria-label={`${testimonial.rating} od 5 zvjezdica`}
          >
            {"★".repeat(testimonial.rating)}
          </p>
          <blockquote className="mt-3 text-xl md:text-2xl font-medium text-gray-900 leading-relaxed">
            &bdquo;{shortQuote(testimonial.quote)}&ldquo;
          </blockquote>
          <figcaption className="mt-3 text-sm text-gray-500">
            {testimonial.author} · {testimonial.source}
          </figcaption>
        </figure>
      </div>
    </section>
  );
};

export default LpProof;
