export default function About() {
  return (
    <section id="about" className="bg-marigold">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[1fr_1.15fr] md:gap-14 md:py-24">
        <h2 className="font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl">
          It started with a grandmother and a clay pot
        </h2>
        <div className="max-w-xl space-y-5 text-lg leading-relaxed">
          <p>
            Before the shop there was a kitchen, a pot of café de olla and
            neighbors who came by without calling first. Our grandmother told
            nahual stories while the coffee settled.
          </p>
          <p>
            We kept the pot, the stories and the open door. The beans come from
            Salvadoran highland farms, and we roast them in small batches every
            Tuesday.
          </p>
        </div>
      </div>
    </section>
  );
}
