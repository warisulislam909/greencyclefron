import Guard from '@/components/Guard';
export default function L({ children }) { return <Guard role="ADMIN" links={[['/admin/dashboard','Overview'],['/admin/requests','Requests'],['/admin/categories','Categories'],['/admin/areas','Areas'],['/admin/centers','Recycling centers'],['/admin/operators','Operators'],['/admin/profile','Profile']]}>{children}</Guard>; }
