'use client';
import { useParams } from 'next/navigation';
import useApi from '@/components/useApi';
import ImageField from '@/components/ImageField';
export default function P() {
  const { id } = useParams();
  const { data: r, error, run } = useApi('/requests/' + id);
  const centers = useApi('/centers').data;
  if (!r) return <p>{error || 'Loading…'}</p>;
  const send = (action, map) => e => { e.preventDefault(); run(`/requests/${id}/${action}`, map(Object.fromEntries(new FormData(e.target)))); };
  return <div className="space-y-3"><h1 className="text-2xl font-bold">{r.number}: {r.status}</h1><p className="text-red-700">{error}</p>
    {r.items.filter(i => i.image).map(i => <img key={i.categoryId} src={i.image} alt={i.name} className="h-24 rounded" />)}<p>{r.customerName}, {r.address}. Preferred: {r.preferredDate?.slice(0, 10)}, {r.slot}. {r.instructions}</p>
    {r.items.map(i => <p key={i.categoryId}>{i.name}: estimated {i.estimated}kg, actual {i.actual ?? '-'}kg, {i.processing}</p>)}
    {['APPROVED','SCHEDULED'].includes(r.status) && <form onSubmit={send('schedule', d => d)} className="space-y-2"><input type="date" name="date" required /><select name="slot"><option>9am to 12pm</option><option>2pm to 5pm</option></select><button>Save schedule</button></form>}
    {r.status === 'SCHEDULED' && <form onSubmit={send('collect', ({ notes, proof, ...weights }) => ({ notes, proof, weights }))} className="space-y-2">{r.items.map(i => <input key={i.categoryId} name={i.categoryId} type="number" step="any" min="0" placeholder={`${i.name} actual kg`} required />)}<input name="notes" placeholder="Collection notes" /><p>Collection proof (optional)</p><ImageField name="proof" /><button>Record collection</button></form>}
    {r.status === 'PAID' && r.items.map(i => <form key={i.categoryId} onSubmit={send('recycle', d => ({ ...d, categoryId: i.categoryId, recyclable: +d.recyclable, nonRecyclable: +d.nonRecyclable }))} className="space-y-2"><p>{i.name} ({i.actual}kg)</p><input name="recyclable" type="number" step="any" min="0" placeholder="Recyclable kg" required /><input name="nonRecyclable" type="number" step="any" min="0" placeholder="Non-recyclable kg" required /><select name="center"><option value="">Recycling center (optional)</option>{centers?.map(c => <option key={c._id}>{c.name}</option>)}</select><input name="notes" placeholder="Processing notes" /><button>Save {i.name}</button></form>)}
    {r.status === 'PAID' && r.items.every(i => i.processing === 'PROCESSED') && <button onClick={() => run(`/requests/${id}/complete`, {})}>Mark completed</button>}</div>;
}
