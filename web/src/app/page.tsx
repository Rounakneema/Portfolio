import { pageMetadata } from '@/lib/seo';
import { HubClient } from '@/components/HubClient';
import JsonLd, { homeQuestions } from '@/components/JsonLd';

export const metadata = pageMetadata("/", "Rounak Neema | DevOps & Cloud Engineering Portfolio", "Rounak Neema is a final-year NMIMS student seeking a six-month DevOps or cloud internship in India. See his Kubernetes CI/CD project and merged Go contribution to SPQR.");

export default function Home() {
  return (
    <>
      <JsonLd type="home" />
      <HubClient questions={homeQuestions} />
    </>
  );
}




