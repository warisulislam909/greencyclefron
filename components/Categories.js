'use client';
import useApi from './useApi';
export default function Categories({ title }) {
  const { data, error } = useApi('/categories');
  return <><h1 className="mb-3 text-2xl font-bold">{title}</h1>{data?.length === 0 && <p>No services available yet. Please check back soon.</p>}{!data && <p>{error || 'Loading…'}</p>}
    <div className="grid gap-3 sm:grid-cols-2">{data?.map(c => <article key={c._id} className="rounded border bg-white p-3">
      <img src={c.image} alt={c.name} className="h-40 w-full object-cover" /><h2 className="font-bold">{c.name}, ৳{c.price}/kg</h2><p>{c.description}</p>
      <details><summary>Accepted waste</summary>{c.examples?.join(', ')}</details>
      <a className="underline" href="/dashboard/request-pickup">Request pickup</a></article>)}</div></>;
}

