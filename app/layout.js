import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
export const metadata = { title: 'GreenCycle' };
export default function Layout({ children }) {
  return <html lang="en"><body><Navbar /><main className="mx-auto max-w-3xl p-4">{children}</main><Footer /></body></html>;
}
