'use client';
import { useParams } from 'next/navigation';
import useApi from '@/components/useApi';
export default function P() {
  const { id } = useParams();
  const { data: r, error } = useApi('/requests/' + id);
  if (!r) return error ? <p>{error}</p> : <div className="skeleton h-40 w-full" />;
  const day = d => d ? d.slice(0, 10) : '-';
  const rows = [['Customer', `${r.customer?.name}, ${r.customer?.email}, ${r.customer?.phone || '-'}`], ['Operator', r.operator ? `${r.operator.name}, ${r.operator.phone}` : 'Not assigned'],
    ['Address', r.address], ['Preferred', `${day(r.preferredDate)}, ${r.slot}`], ['Scheduled', day(r.scheduledDate)], ['Instructions', r.instructions || '-'],
    ['Estimated fee', `৳${r.estimatedFee}`], ['Final fee', r.finalFee ? `৳${r.finalFee}` : '-'], ['Collection notes', r.collectionNotes || '-'], ['Rejection reason', r.rejectionReason || '-']];
  return <div className="space-y-4"><h1 className="text-2xl font-bold">{r.number} <span className="badge badge-success">{r.status}</span> <span className="badge badge-outline">{r.paymentStatus}</span></h1>
    <div className="card bg-base-100 p-4 shadow">{rows.map(([k, v]) => <p key={k}><b>{k}: </b>{v}</p>)}</div>
    <div className="overflow-x-auto rounded-box bg-base-100 shadow"><table className="table"><thead><tr>{['Category', 'Estimated', 'Actual', 'Recycled', 'Not recycled', 'Center'].map(h => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>{r.items.map(i => <tr key={i.categoryId}>{[i.name, i.estimated, i.actual, i.recyclable, i.nonRecyclable, i.center].map((v, n) => <td key={n}>{v ?? '-'}</td>)}</tr>)}</tbody></table></div>
    <div className="flex flex-wrap gap-2">{[...r.items.map(i => i.image), r.proof].filter(Boolean).map(src => <img key={src} src={src} alt="Waste" className="h-28 rounded" />)}</div></div>;
}
