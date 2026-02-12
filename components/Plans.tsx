
import React from 'react';
import { Plan } from '../types';

interface PlansProps {
  plans: Plan[];
  onCreate: () => void;
}

export const Plans: React.FC<PlansProps> = ({ plans, onCreate }) => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-lg font-semibold">Subscription Rules</h2>
          <p className="text-sm text-[#6d7175]">Define recurring discounts and billing cycles.</p>
        </div>
        <button 
          onClick={onCreate}
          className="bg-[#008060] hover:bg-[#006e52] text-white px-4 py-2 rounded font-medium text-sm transition-colors shadow-sm"
        >
          Create New Plan
        </button>
      </div>

      <div className="bg-white border border-[#d2d5d9] rounded-lg shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-[#f6f6f7] border-b border-[#d2d5d9] text-[#6d7175] text-xs font-semibold uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4">Plan Name</th>
              <th className="px-6 py-4">Interval</th>
              <th className="px-6 py-4">Discount</th>
              <th className="px-6 py-4">Active Subs</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f0f0f0] text-sm">
            {plans.map((plan) => (
              <tr key={plan.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-[#202223]">{plan.name}</td>
                <td className="px-6 py-4 text-[#6d7175]">Every {plan.intervalCount} {plan.interval}(s)</td>
                <td className="px-6 py-4 font-semibold text-[#008060]">{plan.discountPercentage}% OFF</td>
                <td className="px-6 py-4 text-[#202223]">{plan.activeCount}</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 rounded-full bg-green-100 text-green-700 text-[10px] font-bold uppercase">Active</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button 
                    onClick={() => alert(`Editing plan: ${plan.name}`)}
                    className="text-[#005bd3] hover:underline font-medium text-xs"
                  >
                    Edit Rule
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
