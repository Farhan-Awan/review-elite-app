
import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Review } from '../types';

interface DashboardProps {
  reviews: Review[];
}

export const Dashboard: React.FC<DashboardProps> = ({ reviews }) => {
  const [timeRange, setTimeRange] = useState('6 months');

  const avgRating = reviews.length > 0 
    ? (reviews.reduce((acc, curr) => acc + curr.rating, 0) / reviews.length).toFixed(1)
    : "0.0";

  const ugcCount = reviews.filter(r => r.hasMedia).length;
  const ugcRate = reviews.length > 0 ? Math.round((ugcCount / reviews.length) * 100) : 0;

  const sentimentData = [
    { name: '5 Stars', count: reviews.filter(r => r.rating === 5).length, color: '#008060' },
    { name: '4 Stars', count: reviews.filter(r => r.rating === 4).length, color: '#008060' },
    { name: '3 Stars', count: reviews.filter(r => r.rating === 3).length, color: '#FFB800' },
    { name: '2 Stars', count: reviews.filter(r => r.rating === 2).length, color: '#D82C0D' },
    { name: '1 Star', count: reviews.filter(r => r.rating === 1).length, color: '#D82C0D' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-lg border border-[#d2d5d9] shadow-sm">
          <p className="text-xs font-semibold text-[#6d7175] uppercase mb-1">Avg Rating</p>
          <div className="flex items-baseline gap-2">
            <h2 className="text-2xl font-bold text-[#202223]">{avgRating} / 5</h2>
            <div className="flex text-yellow-500">
               {['★','★','★','★','★'].map((s,i) => <span key={i} className={i < Math.round(parseFloat(avgRating)) ? 'opacity-100' : 'opacity-30'}>{s}</span>)}
            </div>
          </div>
        </div>
        <div className="bg-white p-5 rounded-lg border border-[#d2d5d9] shadow-sm">
          <p className="text-xs font-semibold text-[#6d7175] uppercase mb-1">Total Reviews</p>
          <h2 className="text-2xl font-bold text-[#202223]">{reviews.length}</h2>
        </div>
        <div className="bg-white p-5 rounded-lg border border-[#d2d5d9] shadow-sm">
          <p className="text-xs font-semibold text-[#6d7175] uppercase mb-1">UGC Rate</p>
          <div className="flex items-baseline gap-2">
            <h2 className="text-2xl font-bold text-[#202223]">{ugcRate}%</h2>
            <span className="text-green-600 text-xs font-bold">Photos/Videos</span>
          </div>
        </div>
        <div className="bg-white p-5 rounded-lg border border-[#d2d5d9] shadow-sm">
          <p className="text-xs font-semibold text-[#6d7175] uppercase mb-1">Net Sentiment</p>
          <div className="flex items-baseline gap-2">
            <h2 className="text-2xl font-bold text-[#202223]">+{reviews.filter(r => r.sentiment === 'Positive').length}</h2>
            <span className="text-blue-600 text-xs font-bold">Growth</span>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg border border-[#d2d5d9] shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-semibold text-[#202223]">Rating Distribution</h3>
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="text-sm border rounded px-2 py-1 bg-white cursor-pointer"
          >
            <option>7 Days</option>
            <option>30 Days</option>
            <option>6 months</option>
          </select>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={sentimentData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f0f0f0" />
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" width={70} tickLine={false} axisLine={false} fontSize={12} />
              <Tooltip 
                 cursor={{fill: 'transparent'}}
                 contentStyle={{ borderRadius: '8px', border: '1px solid #d2d5d9' }}
              />
              <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                {sentimentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
