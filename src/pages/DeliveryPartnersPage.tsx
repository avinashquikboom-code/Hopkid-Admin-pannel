import React, { useState } from 'react';
import { HopkidIcon } from '../components/common/HopkidIcon';

interface PartnerRow {
  id: string;
  name: string;
  mobile: string;
  city: string;
  status: 'Verified' | 'Pending';
  online: boolean;
  deliveriesToday: number;
  earningsMonth: string;
  attendance: string;
}

const INITIAL_PARTNERS: PartnerRow[] = [
  {
    id: 'DP-1042',
    name: 'Arjun Deshmukh',
    mobile: '+91 98765 11223',
    city: 'Pune',
    status: 'Verified',
    online: true,
    deliveriesToday: 7,
    earningsMonth: '₹18,420',
    attendance: 'Checked In (09:05 AM)',
  },
  {
    id: 'DP-1049',
    name: 'Vikram Joshi',
    mobile: '+91 98220 44556',
    city: 'Pune',
    status: 'Pending',
    online: false,
    deliveriesToday: 0,
    earningsMonth: '₹6,200',
    attendance: 'Offline',
  },
];

export const DeliveryPartnersPage: React.FC = () => {
  const [partners, setPartners] = useState<PartnerRow[]>(INITIAL_PARTNERS);

  const toggleVerify = (id: string) => {
    setPartners((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, status: p.status === 'Verified' ? 'Pending' : 'Verified' }
          : p
      )
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#EBEBEB] bg-white p-5 shadow-sm">
        <div>
          <h1 className="text-xl font-extrabold text-[#242424]">
            Delivery Partners Management
          </h1>
          <p className="mt-1 text-xs font-medium text-[#545454]">
            Manage partner accounts, document verification, availability, earnings, and attendance.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF7F4] px-3 py-1.5 text-xs font-bold text-[#3BA38B]">
          <HopkidIcon name="orders" className="h-4 w-4" />
          {partners.filter((p) => p.online).length} Online Now
        </span>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[#EBEBEB] bg-white p-5 shadow-sm">
        <table className="w-full min-w-[680px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#EBEBEB] text-[11.5px] font-bold uppercase text-[#545454]">
              <th className="pb-3 pr-3">Partner</th>
              <th className="pb-3 pr-3">Availability</th>
              <th className="pb-3 pr-3">Verification</th>
              <th className="pb-3 pr-3">Today</th>
              <th className="pb-3 pr-3">Monthly Earnings</th>
              <th className="pb-3 pr-3">Attendance</th>
              <th className="pb-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EBEBEB] text-sm">
            {partners.map((p) => (
              <tr key={p.id} className="hover:bg-[#F7F7F7]">
                <td className="py-3.5 pr-3">
                  <p className="font-bold text-[#242424]">
                    {p.name} <span className="text-xs text-[#3BA38B]">({p.id})</span>
                  </p>
                  <p className="text-xs text-[#545454]">
                    {p.mobile} • {p.city}
                  </p>
                </td>
                <td className="py-3.5 pr-3">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      p.online
                        ? 'bg-[#E7F8EA] text-[#15803D]'
                        : 'bg-[#F8F8F8] text-[#545454]'
                    }`}
                  >
                    {p.online ? 'Online' : 'Offline'}
                  </span>
                </td>
                <td className="py-3.5 pr-3">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      p.status === 'Verified'
                        ? 'bg-[#EBF7F4] text-[#057A70]'
                        : 'bg-[#F1F3CD] text-[#242424]'
                    }`}
                  >
                    {p.status}
                  </span>
                </td>
                <td className="py-3.5 pr-3 font-bold">{p.deliveriesToday} orders</td>
                <td className="py-3.5 pr-3 font-extrabold text-[#242424]">
                  {p.earningsMonth}
                </td>
                <td className="py-3.5 pr-3 text-xs text-[#545454]">
                  {p.attendance}
                </td>
                <td className="py-3.5 text-right">
                  <button
                    type="button"
                    onClick={() => toggleVerify(p.id)}
                    className="rounded-xl bg-[#3BA38B] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#057A70]"
                  >
                    {p.status === 'Verified' ? 'Revoke' : 'Approve Docs'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
