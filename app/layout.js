import './globals.css';
export const metadata = { title: 'GreenCycle' };
export default function Layout({ children }) {
  return <html lang="en"><body><nav className="flex flex-wrap gap-4 bg-emerald-900 p-4 text-white"><a href="/" className="mr-auto font-bold">GreenCycle</a><a href="/about">About</a><a href="/services">Services</a><a href="/waste-categories">Categories</a><a href="/dashboard">Dashboard</a><a href="/login">Login</a></nav><main className="mx-auto max-w-3xl p-4">{children}</main><footer className="mt-10 bg-emerald-900 p-4 text-center text-white">GreenCycle: cleaner streets, more recycling. <a href="/privacy">Privacy</a> <a href="/terms">Terms</a> © 2026</footer></body></html>;
}
