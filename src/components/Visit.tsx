const hours = [
  { days: "Monday to Friday", time: "7:00 am to 7:00 pm" },
  { days: "Saturday", time: "8:00 am to 8:00 pm" },
  { days: "Sunday", time: "8:00 am to 2:00 pm" },
];

export default function Visit() {
  return (
    <section
      id="visit"
      className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1fr_1.15fr] md:gap-14 md:py-24"
    >
      <div>
        <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Come by
        </h2>
        <address className="mt-6 text-lg leading-relaxed not-italic">
          12 Jaguar Street
          <br />
          San Salvador, El Salvador
        </address>
        <p className="mt-2 text-leaf/80">
          Look for the yellow mask above the door.
        </p>
      </div>
      <dl>
        {hours.map((row) => (
          <div
            key={row.days}
            className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-b border-leaf/20 py-5 text-lg first:pt-0"
          >
            <dt className="font-bold">{row.days}</dt>
            <dd className="tabular-nums">{row.time}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
