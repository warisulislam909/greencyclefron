'use client';
import useApi from './useApi';
const Col = ({ title, links }) => <div><h3 className="font-bold">{title}</h3>{links.map(([h, t]) => <a key={t} href={h} className="block">{t}</a>)}</div>;
export default function Footer() {
  const { data } = useApi('/categories');
  return <footer className="mt-10 bg-emerald-900 p-6 text-white"><div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-4">
    <div><h3 className="font-bold">♻️ GreenCycle</h3><p>Waste collection and recycling for homes and businesses.</p></div>
    <Col title="Quick links" links={[['/', 'Home'], ['/about', 'About Us'], ['/services', 'Services'], ['/privacy', 'Privacy Policy'], ['/terms', 'Terms and Conditions']]} />
    <Col title="Waste categories" links={(data || []).map(c => ['/waste-categories', c.name])} />
    <Col title="Contact" links={[['mailto:support@greencycle.example', 'support@greencycle.example'], ['tel:+8801700000000', '+880 1700-000000'], ['https://facebook.com', 'Facebook'], ['https://x.com', 'X']]} />
  </div><p className="mt-4 text-center">© 2026 GreenCycle</p></footer>;
}

