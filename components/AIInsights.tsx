
import React, { useState, useEffect } from 'react';
import { getReviewInsights } from '../geminiService';
import { AIReviewInsight } from '../types';

interface AIInsightsProps {
  onImplement: (topic: string) => void;
}

export const AIInsights: React.FC<AIInsightsProps> = ({ onImplement }) => {
  const [insights, setInsights] = useState<AIReviewInsight[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      const data = await getReviewInsights("Latest 100 reviews for Coffee Beans and Pods");
      setInsights(data);
      setLoading(false);
    };
    fetch();
  }, []);

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-[#d2d5d9] p-8 rounded-xl relative overflow-hidden shadow-sm">
        <div className="relative z-10 flex items-center gap-6">
          <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center">
             <svg className="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-[#202223] mb-1">Sentiment Intelligence</h2>
            <p className="text-[#6d7175] text-sm max-w-xl">
              Gemini is monitoring your reviews 24/7. Below are high-priority findings and 2026 trending customer expectations.
            </p>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
           <div className="w-12 h-12 border-2 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
           <p className="text-[#6d7175] font-medium text-sm">Decoding customer sentiment...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {insights.map((insight, idx) => (
            <div key={idx} className="bg-white border border-[#d2d5d9] rounded-lg p-6 hover:shadow-md transition-all flex flex-col h-full">
              <div className="flex items-center justify-between mb-4">
                 <h3 className="font-bold text-gray-900">{insight.topic}</h3>
                 <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                   insight.sentiment === 'Positive' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                 }`}>
                   {insight.sentiment}
                 </span>
              </div>
              <p className="text-sm text-[#6d7175] mb-6 flex-grow">{insight.summary}</p>
              <div className="bg-[#f6f6f7] p-4 rounded-lg">
                <p className="text-[10px] font-bold text-[#6d7175] uppercase mb-1 tracking-tight">AI Recommendation</p>
                <p className="text-sm font-medium text-[#202223] leading-relaxed mb-4">{insight.actionableTip}</p>
                <button 
                  onClick={() => onImplement(insight.topic)}
                  className="w-full bg-white border border-[#d2d5d9] py-2 text-purple-600 text-xs font-bold rounded shadow-sm hover:border-purple-600 transition-colors"
                >
                  Implement strategy
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
