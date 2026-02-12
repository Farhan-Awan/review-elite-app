
import React from 'react';
import { Review } from '../types';

interface GalleryProps {
  reviews: Review[];
  onDownload: () => void;
}

export const Gallery: React.FC<GalleryProps> = ({ reviews, onDownload }) => {
  const mediaReviews = reviews.filter(r => r.hasMedia);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-lg font-semibold">Visual Proof Assets</h2>
          <p className="text-sm text-[#6d7175]">Curate and manage customer photos and videos.</p>
        </div>
        <div className="flex gap-2">
           <button 
            onClick={onDownload}
            className="px-4 py-2 border border-[#d2d5d9] rounded bg-white text-sm font-medium hover:bg-gray-50"
           >
             Download Bundle
           </button>
           <button 
            onClick={() => alert("Launching Ad Builder with curated assets...")}
            className="px-4 py-2 bg-[#008060] text-white rounded text-sm font-medium hover:bg-[#006e52]"
           >
             Create UGC Ad
           </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {mediaReviews.map((review) => (
          <div key={review.id} className="group relative bg-white border border-[#d2d5d9] rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all">
            <img src={review.mediaUrl} className="w-full h-48 object-cover" alt="Review" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity">
              <p className="text-white text-[10px] font-bold truncate mb-2">{review.customerName}</p>
              <div className="flex gap-2">
                 <button className="flex-1 bg-white/20 hover:bg-white/40 text-white text-[10px] py-1 rounded backdrop-blur-md font-bold uppercase tracking-wider">
                   Approve
                 </button>
                 <button className="bg-white/20 hover:bg-white/40 text-white p-1 rounded backdrop-blur-md">
                   <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                 </button>
              </div>
            </div>
          </div>
        ))}
        {mediaReviews.length === 0 && (
          <div className="col-span-full py-12 bg-gray-50 border-2 border-dashed rounded-lg text-center">
            <p className="text-[#6d7175]">No visual reviews uploaded yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};
