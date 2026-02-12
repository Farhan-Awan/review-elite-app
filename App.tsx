
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { Reviews } from './components/Reviews';
import { Gallery } from './components/Gallery';
import { AIInsights } from './components/AIInsights';
// Added Plans import to fix the "Cannot find name 'Plans'" error
import { Plans } from './components/Plans';
import { MOCK_REVIEWS, MOCK_PLANS } from './constants';
import { Review, Plan, ReviewStatus } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [reviews, setReviews] = useState<Review[]>(MOCK_REVIEWS);
  const [plans, setPlans] = useState<Plan[]>(MOCK_PLANS);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  // Auto-hide toast
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    setToast({ message, type });
  };

  const handleUpdateReviewStatus = (id: string, status: ReviewStatus) => {
    setReviews(prev => prev.map(r => r.id === id ? { ...r, status } : r));
    showToast(`Review marked as ${status}`);
  };

  const handleAddPlan = () => {
    const name = prompt("Enter Plan Name:");
    if (!name) return;
    const newPlan: Plan = {
      id: `P-${Date.now()}`,
      name,
      interval: 'month',
      intervalCount: 1,
      discountPercentage: 10,
      activeCount: 0
    };
    setPlans(prev => [...prev, newPlan]);
    showToast("Subscription plan created!");
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': 
        return <Dashboard reviews={reviews} />;
      case 'reviews': 
        return <Reviews reviews={reviews} onUpdateStatus={handleUpdateReviewStatus} onExport={() => showToast("Exporting reviews to CSV...", "info")} />;
      case 'gallery': 
        return <Gallery reviews={reviews} onDownload={() => showToast("Preparing UGC ZIP file...", "info")} />;
      case 'insights': 
        return <AIInsights onImplement={(topic) => showToast(`Successfully implemented ${topic} optimization!`)} />;
      case 'settings': 
        return (
          <div className="bg-white p-8 rounded-lg border border-[#d2d5d9] max-w-3xl">
            <h2 className="text-xl font-bold mb-6 text-[#202223]">App Settings</h2>
            <div className="space-y-8">
              <section>
                <h3 className="font-semibold mb-3">Review Triggers</h3>
                <p className="text-sm text-[#6d7175] mb-4">How long after delivery should we request a review?</p>
                <div className="flex items-center gap-4">
                   <input type="number" defaultValue={7} className="w-20 bg-white border border-[#d2d5d9] rounded p-2 text-sm" />
                   <span className="text-sm text-[#6d7175]">days after Fulfillment</span>
                </div>
              </section>
              
              <section className="border-t pt-8">
                <h3 className="font-semibold mb-3">Coupon Incentives</h3>
                <p className="text-sm text-[#6d7175] mb-4">Reward customers who attach photos or videos.</p>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 text-[#008060] rounded" />
                    <span className="text-sm">Enable Photo Reward (10% Discount)</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 text-[#008060] rounded" />
                    <span className="text-sm">Enable Video Reward (15% Discount)</span>
                  </label>
                </div>
              </section>

              <section className="border-t pt-8">
                 <button 
                  onClick={() => showToast("Settings updated successfully!")}
                  className="bg-[#008060] text-white px-6 py-2 rounded font-bold shadow-sm hover:bg-[#006e52] transition-colors"
                 >
                   Save Settings
                 </button>
              </section>
            </div>
          </div>
        );
      case 'plans':
        return <Plans plans={plans} onCreate={handleAddPlan} />;
      default: return <Dashboard reviews={reviews} />;
    }
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
      
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 animate-bounce">
          <div className={`px-6 py-3 rounded-lg shadow-xl text-white font-medium flex items-center gap-3 ${toast.type === 'success' ? 'bg-[#008060]' : 'bg-[#005bd3]'}`}>
            {toast.type === 'success' ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            )}
            {toast.message}
          </div>
        </div>
      )}
    </Layout>
  );
};

export default App;
