'use client';
import { useParams } from 'next/navigation';
import useApi from '@/components/useApi';
import { api } from '@/lib/client';
const steps = ['REQUESTED', 'APPROVED', 'SCHEDULED', 'COLLECTED', 'AWAITING_PAYMENT', 'PAID', 'COMPLETED'];
export default function Details() {
  const { id } = useParams();
  const { data: r, error, run } = useApi('/requests/' + id);
  if (!r) return <p>{error || 'Loading...'}</p>;
  const pay = () => api(`/requests/${id}/pay`, {}).then(x => location.href = x.url).catch(e => alert(e.message));
  const now = steps.indexOf(r.status);
  const rows = [['Status', r.status], ['Payment', r.paymentStatus], ['Address', r.address], ['Preferred', `${r.preferredDate?.slice(0, 10)}, ${r.slot}`],
    ['Scheduled', r.scheduledDate ? `${r.scheduledDate.slice(0, 10)}, ${r.scheduledSlot}` : '-'], ['Operator', r.operator ? `${r.operator.name} (${r.operator.phone || '-'})` : 'Not assigned'],
    ['Estimated fee', `Tk ${r.estimatedFee}`], ['Final fee', r.finalFee ? `Tk ${r.finalFee}` : '-'], ['Collection notes', r.collectionNotes || '-']];
  return <div className="space-y-4"><h1 className="text-2xl font-bold">{r.number}</h1><p className="text-red-700">{error}</p>
    {now >= 0 ? <ol className="flex flex-wrap gap-2">{steps.map((s, i) => <li key={s} className={`rounded px-2 py-1 text-sm ${i <= now ? 'bg-emerald-800 text-white' : 'bg-white'}`}>{s}</li>)}</ol>
      : <p className="rounded bg-red-100 p-3">{r.status}{r.rejectionReason ? `: ${r.rejectionReason}` : ''}</p>}
    <div className="rounded bg-white p-4 shadow">{rows.map(([k, v]) => <p key={k}><b>{k}: </b>{v}</p>)}</div>
    <div className="rounded bg-white p-4 shadow"><h2 className="font-bold">Waste and recycling</h2>
      {r.items.map(i => <p key={i.categoryId}>{i.name}: estimated {i.estimated} kg, actual {i.actual ?? '-'} kg{i.processing === 'PROCESSED' ? `, recycled ${i.recyclable} kg, not recycled ${i.nonRecyclable} kg` : ', recycling pending'}</p>)}</div>
    {r.status === 'AWAITING_PAYMENT' && <button onClick={pay}>Pay now</button>}
    {['REQUESTED', 'APPROVED', 'SCHEDULED'].includes(r.status) && <button onClick={() => confirm('Cancel this request?') && run(`/requests/${id}/cancel`, {})}>Cancel request</button>}
  </div>;
}
