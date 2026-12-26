'use client';
import { useState } from 'react';
import useApi from './useApi';
import ImageField from './ImageField';

export default function Manage({ title, path, fields }) {
  const { data, error, run } = useApi(path);
  const [search, setSearch] = useState(''), [page, setPage] = useState(1);
  const found = data?.filter(x => x.name.toLowerCase().includes(search.toLowerCase())) || [];
  const read = form => {
    const body = Object.fromEntries(new FormData(form));
    if (body.examples !== undefined) body.examples = body.examples.split(',').map(x => x.trim()).filter(Boolean);
    return body;
  };
  const inputs = item => fields.map(([name, label, type = 'text']) => (
    <label key={name} className="block">{label}
      {name === 'image' ? <ImageField name={name} defaultValue={item?.[name]} required /> : <input name={name} type={type} step="any" min="0" required
        defaultValue={Array.isArray(item?.[name]) ? item[name].join(', ') : item?.[name] ?? ''} />}
    </label>
  ));
  async function add(e) {
    e.preventDefault();
    const form = e.target;
    if (!read(form).image && fields.some(f => f[0] === 'image')) return alert('Upload an image first');
    if (await run(path, read(form))) { form.reset(); location.reload(); }
  }
  async function update(e, id) {
    e.preventDefault();
    if (await run(`${path}/${id}`, read(e.target), 'PATCH')) alert('Saved');
  }

  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="text-red-700">{error}</p>
      <form onSubmit={add} className="space-y-2">{inputs()}<button>Add</button></form>
      {!data && !error && <p>Loading...</p>}
      <input placeholder="Search by name" value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
      {found.slice((page - 1) * 5, page * 5).map(x => (
        <div key={x._id} className="rounded bg-white p-3 shadow">
          <p className="font-bold">{x.name} {x.price != null && `Tk ${x.price}/kg`} ({x.active ? 'active' : 'inactive'})</p>
          <details className="my-2">
            <summary className="cursor-pointer underline">View and edit</summary>
            {x.image && <img src={x.image} alt={x.name} className="my-2 h-32 rounded object-cover" />}
            <form onSubmit={e => update(e, x._id)} className="space-y-2">{inputs(x)}<button>Save changes</button></form>
          </details>
          <button onClick={() => run(`${path}/${x._id}`, { active: !x.active }, 'PATCH')}>{x.active ? 'Deactivate' : 'Activate'}</button>{' '}
          <button onClick={() => confirm(`Delete ${x.name}? A used one is only deactivated.`) && run(`${path}/${x._id}`, undefined, 'DELETE')}>Delete</button>
        </div>
      ))}
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button>{' '}<button disabled={page * 5 >= found.length} onClick={() => setPage(page + 1)}>Next</button>
    </div>
  );
}
