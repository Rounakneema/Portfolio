import { ProjectFooter } from '@/components/ProjectFooter';
import { ReactNode } from 'react';
import { OsaNav } from '@/components/osa/OsaNav';

export default function OsaLayout({ children }: { children: ReactNode }) {
  return (
    <div className="bg-[#07090d] min-h-screen text-zinc-200">
      <OsaNav />
      {children}
      <ProjectFooter slug="osa" />
    </div>
  );
}
