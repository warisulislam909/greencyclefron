'use client';
import { useEffect, useState } from 'react';
import { api } from '@/lib/client';
export default function Pickup() {
  const [cats, setCats] = useState([]), [areas, setAreas] = useState([]), [w, setW] = useState({}), [msg, setMsg] = useState('');
  useEffect(() => { Promise.all([api('/categories'), api('/areas')]).then(([c, a]) => { setCats(c); setAreas(a); }).catch(e => setMsg(e.message)); }, []);
  async function submit(e) {
    e.preventDefault();
    const items = Object.entries(w).filter(([, v]) => v > 0).map(([categoryId, estimated]) => ({ categoryId, estimated }));
    try { const r = await api('/requests', { ...Object.fromEntries(new FormData(e.target)), items }); setMsg(`Request ${r.number} submitted`); }
    catch (err) { setMsg(err.message); }
  }
  const total = cats.reduce((s, c) => s + (w[c._id] || 0) * c.price, 0);
  return <form onSubmit={submit} className="space-y-3"><h1 className="text-2xl font-bold">Request a pickup</h1>
    {cats.map(c => <label key={c._id} className="block">{c.name} (৳{c.price}/kg)<input type="number" min="0" step="0.1" onChange={e => setW({ ...w, [c._id]: +e.target.value })} /></label>)}
    <select name="areaId" required><option value="">Select area</option>{areas.map(a => <option key={a._id} value={a._id}>{a.name}</option>)}</select>
    <input name="address" placeholder="Pickup address" required /><input name="preferredDate" type="date" required />
    <select name="slot"><option>9am to 12pm</option><option>2pm to 5pm</option></select>
    <input name="instructions" placeholder="Instructions (optional)" />
    <p>Estimated fee: ৳{total.toFixed(2)}</p><button>Submit request</button><p role="status">{msg}</p></form>;
}
