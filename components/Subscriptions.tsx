
import React from 'react';
import { MOCK_SUBSCRIPTIONS } from '../constants';
import { SubscriptionStatus } from '../types';

const getStatusStyles = (status: SubscriptionStatus) => {
  switch (status) {
    case SubscriptionStatus.ACTIVE: return 'bg-green-100 text-green-800';
    case SubscriptionStatus.PAUSED: return 'bg-yellow-100 text-yellow-800';
    case SubscriptionStatus.CANCELLED: return 'bg-red-100 text-red-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

export const Subscriptions: React.FC = () => {
  return (
    <div className="space-y-4">
      <div className="bg-white border border-[#d2d5d9] rounded-lg p-1 flex gap-1 mb-4 w-fit">
        {['All', 'Active', 'Paused', 'Cancelled'].map((tab) => (
          <button key={tab} className={`px-4 py-1.5 rounded text-sm font-medium transition-colors ${tab === 'All' ? 'bg-[#ebebed] text-[#202223]' : 'text-[#6d7175] hover:bg-[#f6f6f7]'}`}>
            {tab}
          </button>
        ))}
      </div>

      <div className="bg-white border border-[#d2d5d9] rounded-lg shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-[#f6f6f7] border-b border-[#d2d5d9] text-[#6d7175] text-xs font-semibold uppercase">
            <tr>
              <th className="px-6 py-3">Customer</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Plan</th>
              <th className="px-6 py-3">Next Billing</th>
              <th className="px-6 py-3">MRR Contribution</th>
              <th className="px-6 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f0f0f0] text-sm">
            {MOCK_SUBSCRIPTIONS.map((sub) => (
              <tr key={sub.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="font-medium text-[#202223]">{sub.customerName}</div>
                  <div className="text-xs text-[#6d7175]">{sub.email}</div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold uppercase ${getStatusStyles(sub.status)}`}>
                    {sub.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-[#6d7175]">{sub.planName}</td>
                <td className="px-6 py-4 text-[#202223]">{sub.nextBilling}</td>
                <td className="px-6 py-4 font-semibold text-[#202223]">${sub.mrr.toFixed(2)}</td>
                <td className="px-6 py-4 text-right">
                  <button className="text-[#6d7175] hover:text-[#202223]">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z"></path></svg>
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
