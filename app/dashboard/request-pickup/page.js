'use client';
import { useEffect, useState } from 'react';
import ImageField from '@/components/ImageField';
import { api } from '@/lib/client';
const titles = ['Select categories', 'Estimated quantity', 'Pickup information', 'Review and submit'];
export default function Pickup() {
  const [cats, setCats] = useState([]), [areas, setAreas] = useState([]), [step, setStep] = useState(0), [busy, setBusy] = useState(false);
  const [items, setItems] = useState({}), [info, setInfo] = useState({ slot: '9am to 12pm' }), [msg, setMsg] = useState(''), [done, setDone] = useState('');
  useEffect(() => { Promise.all([api('/categories'), api('/areas')]).then(([c, a]) => { setCats(c); setAreas(a); }).catch(e => setMsg(e.message)); }, []);
  const chosen = cats.filter(c => items[c._id]);
  const total = chosen.reduce((s, c) => s + (Number(items[c._id].estimated) || 0) * c.price, 0);
  const toggle = id => setItems(x => { const n = { ...x }; if (n[id]) delete n[id]; else n[id] = {}; return n; });
  function next(e) {
    e.preventDefault(); setMsg('');
    const f = Object.fromEntries(new FormData(e.target));
    if (step === 0 && !chosen.length) return setMsg('Select at least one category');
    if (step === 1) {
      const n = {};
      for (const c of chosen) {
        const estimated = Number(f['w_' + c._id]);
        if (!(estimated > 0)) return setMsg(`Enter a weight for ${c.name}`);
        n[c._id] = { estimated, description: f['d_' + c._id], image: f['i_' + c._id] };
      }
      setItems(n);
    }
    if (step === 2) {
      if (!(new Date(f.preferredDate) > new Date())) return setMsg('Choose a future date');
      setInfo(f);
    }
    setStep(step + 1);
  }
  async function submit() {
    setBusy(true); setMsg('');
    try { const r = await api('/requests', { ...info, items: chosen.map(c => ({ categoryId: c._id, ...items[c._id] })) }); setDone(r.number); }
    catch (e) { setMsg(e.message); }
    setBusy(false);
  }
  if (done) return <div className="rounded-xl bg-white p-6 text-center shadow"><h1 className="text-2xl font-bold">✅ Request submitted</h1><p>Your request number is {done}.</p><a className="underline" href="/dashboard/requests">View my requests</a></div>;
  return <form onSubmit={next} className="space-y-3"><h1 className="text-2xl font-bold">Request a pickup</h1><p>Step {step + 1} of 4: {titles[step]}</p>
    {step === 0 && cats.map(c => <label key={c._id} className="block rounded bg-white p-3 shadow"><input type="checkbox" className="!w-auto" checked={!!items[c._id]} onChange={() => toggle(c._id)} /> {c.name} (৳{c.price}/kg)</label>)}
    {step === 1 && chosen.map(c => <div key={c._id} className="space-y-2 rounded bg-white p-3 shadow"><b>{c.name}</b>
      <input name={'w_' + c._id} type="number" min="0.1" step="0.1" placeholder="Estimated kg" defaultValue={items[c._id].estimated} required />
      <input name={'d_' + c._id} placeholder="Description (optional)" defaultValue={items[c._id].description} /><ImageField name={'i_' + c._id} defaultValue={items[c._id].image} /></div>)}
    {step === 2 && <><select name="areaId" defaultValue={info.areaId} required><option value="">Select area</option>{areas.map(a => <option key={a._id} value={a._id}>{a.name}</option>)}</select>
      <input name="address" placeholder="Pickup address" defaultValue={info.address} required /><input name="preferredDate" type="date" defaultValue={info.preferredDate} required />
      <select name="slot" defaultValue={info.slot}><option>9am to 12pm</option><option>2pm to 5pm</option></select><input name="instructions" placeholder="Additional instructions (optional)" defaultValue={info.instructions} /></>}
    {step === 3 && <div className="rounded bg-white p-4 shadow">{chosen.map(c => <p key={c._id}>{c.name}: {items[c._id].estimated} kg × ৳{c.price}</p>)}
      <p className="font-bold">Estimated fee: ৳{total.toFixed(2)}</p><p>Address: {info.address}, {areas.find(a => a._id === info.areaId)?.name}</p><p>Date and time: {info.preferredDate}, {info.slot}</p></div>}
    <p className="text-red-700" role="status">{msg}</p>
    {step > 0 && <button type="button" onClick={() => setStep(step - 1)}>Back</button>}{' '}
    {step < 3 ? <button key="next">Next</button> : <button key="send" type="button" onClick={submit} disabled={busy}>{busy ? 'Submitting…' : 'Submit request'}</button>}
  </form>;
}
