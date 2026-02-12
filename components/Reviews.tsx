
import React, { useState } from 'react';
import { Review, ReviewStatus } from '../types';

interface ReviewsProps {
  reviews: Review[];
  onUpdateStatus: (id: string, status: ReviewStatus) => void;
  onExport: () => void;
}

export const Reviews: React.FC<ReviewsProps> = ({ reviews, onUpdateStatus, onExport }) => {
  const [filter, setFilter] = useState<'All' | ReviewStatus>('All');
  const [search, setSearch] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);

  const filteredReviews = reviews.filter(r => {
    const matchesFilter = filter === 'All' || r.status === filter;
    const matchesSearch = r.customerName.toLowerCase().includes(search.toLowerCase()) || 
                          r.comment.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div className="flex items-center gap-2 bg-white border border-[#d2d5d9] rounded-lg p-1">
          {['All', ReviewStatus.PENDING, ReviewStatus.PUBLISHED, ReviewStatus.SPAM].map((tab) => (
            <button 
              key={tab} 
              onClick={() => setFilter(tab as any)}
              className={`px-4 py-1.5 rounded text-sm font-medium transition-all ${
                filter === tab ? 'bg-[#ebebed] text-[#202223] shadow-sm' : 'text-[#6d7175] hover:bg-gray-50'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <input 
            type="text" 
            placeholder="Search reviews..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 md:w-64 border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#008060]"
          />
          <button 
            onClick={onExport}
            className="bg-white border border-[#d2d5d9] hover:bg-gray-50 text-[#202223] px-4 py-2 rounded text-sm font-medium"
          >
            Export
          </button>
        </div>
      </div>

      <div className="bg-white border border-[#d2d5d9] rounded-lg shadow-sm overflow-hidden">
        {filteredReviews.length === 0 ? (
          <div className="p-12 text-center text-[#6d7175]">
            <p className="mb-2">No reviews found matching your criteria.</p>
            <button onClick={() => {setFilter('All'); setSearch('');}} className="text-[#005bd3] font-medium hover:underline">Clear all filters</button>
          </div>
        ) : (
          <table className="w-full text-left">
            <thead className="bg-[#f6f6f7] border-b border-[#d2d5d9] text-[#6d7175] text-[10px] font-bold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Review Content</th>
                <th className="px-6 py-4">Sentiment</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f0f0f0]">
              {filteredReviews.map((review) => (
                <tr key={review.id} className="hover:bg-gray-50 align-top group">
                  <td className="px-6 py-4 max-w-md">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-semibold text-sm">{review.customerName}</span>
                      <div className="flex text-yellow-500 text-[10px]">
                        {Array.from({length: 5}).map((_, i) => (
                          <span key={i}>{i < review.rating ? '★' : '☆'}</span>
                        ))}
                      </div>
                      <span className="text-[10px] text-[#6d7175]">{review.createdAt}</span>
                    </div>
                    <p className="text-sm text-[#202223] mb-3 leading-relaxed">{review.comment}</p>
                    {review.hasMedia && (
                      <img src={review.mediaUrl} className="w-16 h-16 rounded object-cover border border-[#d2d5d9]" alt="UGC" />
                    )}
                    {replyingTo === review.id && (
                      <div className="mt-4 p-3 bg-gray-50 rounded border flex flex-col gap-2">
                        <textarea className="w-full border rounded p-2 text-xs" placeholder="Type your reply here..." rows={3} />
                        <div className="flex gap-2 justify-end">
                          <button onClick={() => setReplyingTo(null)} className="text-xs text-gray-500">Cancel</button>
                          <button onClick={() => {setReplyingTo(null);}} className="text-xs bg-[#008060] text-white px-3 py-1 rounded">Post Reply</button>
                        </div>
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      review.sentiment === 'Positive' ? 'bg-green-100 text-green-700' : 
                      review.sentiment === 'Negative' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {review.sentiment}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                     <span className={`text-xs font-medium px-2 py-1 rounded ${
                       review.status === ReviewStatus.PUBLISHED ? 'bg-green-50 text-green-700' :
                       review.status === ReviewStatus.PENDING ? 'bg-yellow-50 text-yellow-700' : 'bg-gray-100 text-gray-500'
                     }`}>
                       {review.status}
                     </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex gap-3 justify-end items-center opacity-0 group-hover:opacity-100 transition-opacity">
                      {review.status !== ReviewStatus.PUBLISHED && (
                        <button onClick={() => onUpdateStatus(review.id, ReviewStatus.PUBLISHED)} className="text-[#008060] text-xs font-semibold hover:underline">Publish</button>
                      )}
                      <button onClick={() => setReplyingTo(review.id)} className="text-[#005bd3] text-xs font-semibold hover:underline">Reply</button>
                      <button onClick={() => onUpdateStatus(review.id, ReviewStatus.HIDDEN)} className="text-red-600 text-xs font-semibold hover:underline">Hide</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};
