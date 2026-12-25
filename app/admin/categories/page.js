import Manage from '@/components/Manage';
export default function P() { return <Manage title="Waste categories" path="/admin/categories" fields={[['name','Name'],['description','Description'],['image','Image URL','url'],['examples','Accepted examples, comma separated'],['price','Price per kg','number']]} />; }
