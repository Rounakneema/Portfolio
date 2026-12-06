import { HubClient } from '@/components/HubClient';
import JsonLd from '@/components/JsonLd';

export const metadata = {
  title: 'Rounak Neema | DevOps & Cloud Engineering Portfolio',
  description: 'Rounak Neema is a final-year NMIMS student seeking a six-month DevOps or cloud internship in India. See his Kubernetes CI/CD project and merged Go contribution to SPQR.',
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <>
      <JsonLd type="home" />
      <HubClient />
    </>
  );
}




