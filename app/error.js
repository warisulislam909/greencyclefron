'use client';
export default function Error({ reset }) {
  return <div className="py-16 text-center"><h1 className="text-3xl font-bold">500: Something went wrong</h1><p className="my-3">Please try again.</p><button onClick={reset}>Try again</button></div>;
}
