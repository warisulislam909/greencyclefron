import Manage from '@/components/Manage';
export default function P() { return <Manage title="Service areas" path="/admin/areas" fields={[['name','Area name'],['city','City or district'],['description','Short description']]} />; }
