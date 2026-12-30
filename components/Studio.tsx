import Photo from "./Photo";

const items = [
  { name: "Elastic bands", image: "bands", focus: "center 65%", text: "Build tone and control with light, adjustable resistance.", time: "45 min", level: "All levels", kit: "Bands provided" },
  { name: "Dumbbells", image: "dumbbells", focus: "center 45%", text: "Grow strength with guided, progressive weight work.", time: "50 min", level: "All levels", kit: "Weights provided" },
  { name: "Foam roller", image: "roller", focus: "center 55%", text: "Ease tight muscles and support recovery between sessions.", time: "30 min", level: "Gentle", kit: "Roller provided" },
];

export default function Studio() {
  return (
    <section id="studio" className="scroll-mt-20">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-title font-semibold uppercase">Main studio</h2>
        <span aria-hidden className="h-px w-1/4 bg-lilac" />
      </div>
      <div className="space-y-4">
        {items.map((item) => (
          <article
            key={item.name}
            className="group grid gap-5 rounded-3xl border border-lilac/50 p-3 transition duration-300 focus-within:bg-blush/60 hover:-translate-y-1 hover:bg-blush/60 hover:shadow-xl md:grid-cols-2"
          >
            <Photo src={`/images/${item.image}.jpg`} label={item.name} className="aspect-[4/3]" position={item.focus} />
            <div className="flex flex-col items-start justify-center p-2 md:p-6">
              <h3 className="text-2xl font-semibold uppercase tracking-tight">{item.name}</h3>
              <p className="mt-3 max-w-sm leading-relaxed text-ink/80">{item.text}</p>
              <dl className="my-6 grid w-full max-w-sm grid-cols-3 gap-2 border-y border-lilac/60 py-3 text-sm">
                {[["Duration", item.time], ["Level", item.level], ["Kit", item.kit]].map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-ink/60">{label}</dt>
                    <dd className="font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>
              <a
                href={`mailto:hello@softform.example?subject=Book ${item.name} class`}
                className="rounded-full border border-ink px-6 py-3 text-sm font-semibold transition group-hover:bg-ink group-hover:text-paper"
              >
                Book class
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
