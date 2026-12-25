import Guard from '@/components/Guard';
export default function L({ children }) { return <Guard role="OPERATOR" links={[['/operator/dashboard','Assigned requests']]}>{children}</Guard>; }
