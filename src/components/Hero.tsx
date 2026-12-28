import NahualMask from "./NahualMask";

export default function Hero() {
  return (
    <section id="top" className="on-dark overflow-hidden bg-leaf text-mist">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-10 pb-16 sm:px-8 md:grid-cols-[1.15fr_1fr] md:pt-14 md:pb-24">
        <div>
          <h1 className="font-display text-5xl leading-[1.02] font-extrabold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            Wake up as someone else.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed">
            In Mesoamerican stories, a nahual can change into an animal. Our
            espresso handles the morning version.
          </p>
          <a
            href="#menu"
            className="mt-8 inline-block rounded-md bg-marigold px-6 py-3.5 font-bold text-leaf transition-colors hover:bg-mist"
          >
            See the menu
          </a>
        </div>
        <NahualMask className="mx-auto w-full max-w-60 md:max-w-md" />
      </div>
    </section>
  );
}
