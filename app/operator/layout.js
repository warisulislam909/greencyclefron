import Guard from '@/components/Guard';
export default function L({ children }) { return <Guard role="OPERATOR" links={[['/operator/dashboard','Assigned requests'],['/operator/recycling','Recycling'],['/operator/profile','Profile']]}>{children}</Guard>; }
