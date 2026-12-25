'use client';
import useApi from '@/components/useApi';

const why = [['🚛', 'Doorstep pickup', 'Choose your date and time slot.'], ['⚖️', 'Fair pricing', 'You pay for the actual weight.'], ['📍', 'Easy tracking', 'Follow every request’s status.']];
const steps = [['📝', 'Submit a request'], ['✅', 'Admin approves it'], ['🚛', 'Operator collects'], ['💳', 'You pay the fee'], ['♻️', 'Waste is recycled']];
const tips = [['Rinse first', 'Clean bottles and cans are easier to recycle.'], ['Keep it dry', 'Wet or oily paper often cannot be recycled.'], ['Separate e-waste', 'Keep batteries and electronics apart from other waste.']];
const faqs = [['How is the fee calculated?', 'Actual weight times the price per kg saved with your request.'], ['Can I cancel?', 'Yes, any time before collection.'], ['Who can use it?', 'Households and businesses.']];

const Cards = ({ items }) => <div className="grid gap-3 sm:grid-cols-3">{items.map(([a, b, c]) => <div key={a} className="rounded-xl bg-white p-4 shadow">{c ? <><p className="text-3xl">{a}</p><h3 className="font-bold">{b}</h3><p>{c}</p></> : <><h3 className="font-bold">{a}</h3><p>{b}</p></>}</div>)}</div>;
const Section = ({ title, children }) => <section className="space-y-3"><h2 className="text-2xl font-bold">{title}</h2>{children}</section>;

export default function Home() {
  const { data, error } = useApi('/categories');
  return <div className="space-y-12 py-6">
    <section className="rounded-2xl bg-emerald-800 p-8 text-center text-white">
      <p className="text-6xl">♻️ 🚛 🌿</p>
      <h1 className="my-3 text-4xl font-bold">Waste picked up, sorted and recycled</h1>
      <p className="mb-5">Book a collection for your home or business.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <a className="rounded bg-white px-4 py-2 font-bold text-emerald-900" href="/dashboard/request-pickup">Request Waste Pickup</a>
        <a className="rounded border border-white px-4 py-2" href="/services">Explore Services</a>
      </div>
    </section>
    <Section title="Waste categories">
      {!data && <p>{error ? 'Could not load categories.' : 'Loading…'}</p>}
      {data?.length === 0 && <p>No categories yet.</p>}
      <div className="grid gap-3 sm:grid-cols-3">{data?.map(c => <div key={c._id} className="rounded-xl bg-white p-3 shadow">
        <img src={c.image} alt={c.name} className="h-36 w-full rounded object-cover" /><h3 className="font-bold">{c.name}</h3><p>{c.description}</p><a className="underline" href="/waste-categories">Learn more</a></div>)}</div>
    </Section>
    <Section title="Why choose us?"><Cards items={why} /></Section>
    <Section title="How it works"><ol className="grid gap-3 sm:grid-cols-5">{steps.map(([icon, text], i) => <li key={text} className="rounded-xl bg-white p-3 text-center shadow"><p className="text-3xl">{icon}</p>{i + 1}. {text}</li>)}</ol></Section>
    <Section title="Recycling awareness"><Cards items={tips} /></Section>
    <Section title="Frequently asked questions">{faqs.map(([q, a]) => <details key={q} className="rounded bg-white p-3"><summary className="font-bold">{q}</summary><p>{a}</p></details>)}</Section>
    <section className="rounded-2xl bg-emerald-200 p-6 text-center"><h2 className="text-2xl font-bold">Ready for a cleaner home?</h2><a className="underline" href="/login">Create your account</a></section>
  </div>;
}
