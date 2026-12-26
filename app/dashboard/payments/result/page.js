'use client';
import { useEffect, useState } from 'react';
import { api } from '@/lib/client';
export default function Result() {
  const [state, setState] = useState({ title: 'Checking your payment…', text: 'Please wait.' });
  useEffect(() => {
    const q = new URLSearchParams(location.search), id = q.get('request');
    api(`/requests/${id}/verify`, {}).then(r => {
      if (r.paymentStatus === 'PAID') setState({ title: '✅ Payment successful', text: `Tk ${r.finalFee} paid for ${r.number}.`, id });
      else if (r.paymentStatus === 'FAILED') setState({ title: '❌ Payment failed', text: 'You have not been marked as paid. You can try again.', id });
      else if (q.get('cancelled')) setState({ title: 'Payment cancelled', text: 'No payment was confirmed. You can try again.', id });
      else setState({ title: 'Payment not confirmed yet', text: 'Refresh this page in a moment.', id });
    }).catch(e => setState({ title: 'Could not check the payment', text: e.message, id }));
  }, []);
  return <div className="space-y-3 rounded-xl bg-white p-6 text-center shadow"><h1 className="text-2xl font-bold">{state.title}</h1><p>{state.text}</p>
    {state.id && <a className="underline" href={`/dashboard/requests/${state.id}`}>View request</a>}</div>;
}
