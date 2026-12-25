const cards = [
  ['Our mission', 'Make waste collection easy and reduce improper disposal.'],
  ['Our vision', 'Cleaner neighbourhoods where useful material is recovered.'],
  ['Our promise', 'Clear prices and a status you can follow for every request.'],
  ['Households', 'Book a pickup for plastic, paper, glass and more.'],
  ['Businesses', 'Arrange collections for shops and offices.'],
  ['Why it matters', 'Less waste in drains and rivers, and healthier surroundings.'],
];
export default function About() {
  return <div className="space-y-8 py-4">
    <section className="rounded-2xl bg-emerald-800 p-8 text-center text-white">
      <h1 className="text-3xl font-bold">About GreenCycle</h1>
      <p className="mt-3">We help homes and businesses book waste pickups, so more material is recycled and less is dumped.</p>
    </section>
    <div className="grid gap-3 sm:grid-cols-3">
      {cards.map(([title, text]) => <div key={title} className="rounded-xl bg-white p-4 shadow"><h2 className="font-bold">{title}</h2><p>{text}</p></div>)}
    </div>
    <section className="rounded-2xl bg-emerald-200 p-6 text-center">
      <h2 className="text-xl font-bold">Start recycling today</h2>
      <a className="underline" href="/dashboard/request-pickup">Request a pickup</a>
    </section>
  </div>;
}
