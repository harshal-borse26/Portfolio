import ScrollReveal from "./ScrollReveal";

// Replace these URLs with your own photography
const photos = [
  {
    url: "./images/ph1.png",
    alt: "Mountain landscape at sunset",
    caption: "Golden Hour",
  },
  {
    url: "./images/ph2.jpg",
    alt: "Portrait in natural light",
    caption: "Candid",
  },
  {
    url: "./images/sunset.jpg",
    alt: "Busy street in the city",
    caption: "Urban Flow",
  },
  {
    url: "./images/jamner.jpg",
    alt: "Close-up of a flower",
    caption: "Macro World",
  },
  {
    url: "./images/glide.jpg",
    alt: "Modern building geometry",
    caption: "Lines & Shadows",
  },
  {
    url: "./images/rcpit.jpg",
    alt: "Beach during sunrise",
    caption: "Wanderlust",
  },
];

const Photography = () => (
  <section id="photography" className="py-24 px-6 max-w-6xl mx-auto relative z-10">
    <ScrollReveal>
      <h2 className="text-4xl md:text-5xl font-bold mb-6 font-heading text-center">
        Through the Lens
      </h2>
    </ScrollReveal>
    <ScrollReveal>
      <p className="text-slate-400 text-center max-w-xl mx-auto mb-16 text-lg">
        When I'm not coding, you'll find me capturing moments. Photography teaches me patience, composition, and the art of telling stories — skills I bring into every interface I design.
      </p>
    </ScrollReveal>

    {/* Masonry Grid */}
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
      {photos.map((photo, idx) => (
        <ScrollReveal key={idx}>
          <div className="break-inside-avoid group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 hover:border-[#4f8cff]/30 transition-all duration-500">
            <img
              src={photo.url}
              alt={photo.alt}
              className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e14]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-5">
              <p className="text-white font-medium text-sm tracking-wide">
                {photo.caption}
              </p>
            </div>
          </div>
        </ScrollReveal>
      ))}
    </div>

    {/* Soft message */}
    <ScrollReveal>
      <p className="text-center text-slate-500 mt-12 text-sm italic">
        View more on my Instagram —{" "}
        <a
          href="https://www.instagram.com/harshal_borse_26/"
          target="_blank"
          rel="noreferrer"
          className="text-[#4f8cff] hover:underline"
        >
          @harshal_borse_26
        </a>
      </p>
    </ScrollReveal>
  </section>
);

export default Photography;