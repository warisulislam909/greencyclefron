'use client';
import { useCallback, useEffect, useState } from 'react';
import { api } from '@/lib/client';
export default function useApi(path) {
  const [data, setData] = useState(), [error, setError] = useState('');
  const load = useCallback(() => api(path).then(setData).catch(e => setError(e.message)), [path]);
  useEffect(() => { load(); }, [load]);
  const run = async (p, body, method) => {
    try { setError(''); await api(p, body, method); await load(); return true; }
    catch (e) { setError(e.message); return false; }
  };
  return { data, error, run };
}
