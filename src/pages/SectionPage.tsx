import React from 'react';
import { useNavigate } from 'react-router-dom';
import { HopkidIcon } from '../components/common/HopkidIcon';

interface SectionPageProps {
  title: string;
  description: string;
}

export const SectionPage: React.FC<SectionPageProps> = ({ title, description }) => {
  const navigate = useNavigate();

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#EBEBEB] bg-white p-6 shadow-sm">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF7F4] px-3 py-1 text-xs font-bold text-[#3BA38B]">
            <HopkidIcon name="sparkles" className="h-3.5 w-3.5" />
            Hopkid Admin Module
          </div>
          <h1 className="mt-2.5 text-2xl font-extrabold text-[#242424]">{title}</h1>
          <p className="mt-1 text-sm text-[#545454]">{description}</p>
        </div>

        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 rounded-xl bg-[#3BA38B] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#057A70]"
        >
          <HopkidIcon name="arrowLeft" className="h-4 w-4" />
          Back to Dashboard
        </button>
      </div>

      <div className="rounded-2xl border border-dashed border-[#D7EFE9] bg-[#EBF7F4]/40 p-10 text-center">
        <p className="text-sm font-semibold text-[#242424]">
          {title} workspace is ready for backend API wiring.
        </p>
        <p className="mt-1 text-xs text-[#545454]">
          Navigation and routing are active. Use the sidebar or Quick Actions to
          switch between modules.
        </p>
      </div>
    </div>
  );
};
