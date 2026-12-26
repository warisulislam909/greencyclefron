'use client';
import { useState } from 'react';
export default function ImageField({ name, defaultValue = '' }) {
  const [url, setUrl] = useState(defaultValue), [msg, setMsg] = useState('');
  async function upload(e) {
    const file = e.target.files[0]; if (!file) return;
    setMsg('Uploading…');
    const body = new FormData(); body.set('file', file);
    try {
      const res = await fetch('/api/upload', { method: 'POST', body });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setUrl(data.url); setMsg('');
    } catch (err) { setMsg(err.message); }
  }
  return <span className="block"><input type="file" accept="image/jpeg,image/png,image/webp" onChange={upload} />
    <input type="hidden" name={name} value={url} />{url && <img src={url} alt="Preview" className="my-1 h-24 rounded" />}<span role="status">{msg}</span></span>;
}
