'use client';
import { useState } from 'react';
import { api } from '@/lib/client';
export default function P() {
  const [chat, setChat] = useState([]), [text, setText] = useState(''), [busy, setBusy] = useState(false), [error, setError] = useState('');
  async function send(e) {
    e.preventDefault(); const message = text.trim(); if (!message) return;
    setBusy(true); setError(''); setText(''); setChat(c => [...c, ['You', message]]);
    try { const { reply } = await api('/ai/chat', { message }); setChat(c => [...c, ['Assistant', reply]]); }
    catch (err) { setError(err.message); setText(message); }
    setBusy(false);
  }
  return <><h1 className="text-2xl font-bold">Recycling assistant</h1>{chat.map(([who, m], i) => <p key={i} className="my-2 whitespace-pre-wrap rounded bg-white p-3"><b>{who}: </b>{m}</p>)}
    {busy && <p className="animate-pulse">Thinking…</p>}<p className="text-red-700">{error}</p>
    <form onSubmit={send} className="flex gap-2"><input value={text} onChange={e => setText(e.target.value)} placeholder="How is glass recycled?" /><button disabled={busy}>Send</button></form></>;
}
