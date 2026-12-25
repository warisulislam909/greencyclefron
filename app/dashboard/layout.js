import Guard from '@/components/Guard';
export default function L({ children }) { return <Guard role="CUSTOMER" links={[['/dashboard','Overview'],['/dashboard/requests','My requests'],['/dashboard/payments','Payments'],['/dashboard/request-pickup','Request pickup'],['/dashboard/assistant','Assistant'],['/dashboard/profile','Profile']]}>{children}</Guard>; }



