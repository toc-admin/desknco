/** Karta od ruba do ruba: Google Maps iframe u grayscale tretmanu, ~60vh visine. */
export default function K4Map() {
  return (
    <section aria-label="Lokacija na karti" className="w-full border-t border-[#E5E5E5]">
      <div
        className="h-[60vh] w-full"
        style={{ filter: "grayscale(1) contrast(0.95)", opacity: 0.9 }}
      >
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2781.057866583254!2d15.914419476950988!3d45.810099471081756!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4765d120c219c8b9%3A0xc66cfb2dca595e0b!2sDesk%26Co!5e0!3m2!1sen!2shr!4v1760620988344!5m2!1sen!2shr"
          title="Desk&Co lokacija — Poljačka 56, Zagreb"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
