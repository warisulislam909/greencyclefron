import Manage from '@/components/Manage';
export default function P() { return <Manage title="Recycling centers" path="/admin/centers" fields={[['name', 'Center name'], ['city', 'City'], ['description', 'Short description']]} />; }
