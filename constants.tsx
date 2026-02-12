
import React from 'react';
import { ReviewStatus, Review, Plan, Subscription, SubscriptionStatus } from './types';

export const MOCK_REVIEWS: Review[] = [
  { id: 'R-101', productName: 'Premium Roast Coffee', customerName: 'Alice Johnson', rating: 5, comment: 'Absolutely incredible aroma. Best beans I have had this year!', status: ReviewStatus.PUBLISHED, sentiment: 'Positive', hasMedia: true, mediaUrl: 'https://picsum.photos/id/102/200/200', createdAt: '2024-05-10' },
  { id: 'R-102', productName: 'Premium Roast Coffee', customerName: 'Bob Smith', rating: 4, comment: 'Great taste, but shipping took a little longer than expected.', status: ReviewStatus.PUBLISHED, sentiment: 'Neutral', hasMedia: false, createdAt: '2024-05-09' },
  { id: 'R-103', productName: 'Reusable Filter Pods', customerName: 'Charlie Brown', rating: 2, comment: 'Doesn\'t fit my machine properly. Leaks a lot.', status: ReviewStatus.PENDING, sentiment: 'Negative', hasMedia: true, mediaUrl: 'https://picsum.photos/id/103/200/200', createdAt: '2024-05-08' },
  { id: 'R-104', productName: 'Premium Roast Coffee', customerName: 'Diana Prince', rating: 5, comment: 'Perfect gift for any coffee lover!', status: ReviewStatus.PUBLISHED, sentiment: 'Positive', hasMedia: false, createdAt: '2024-05-07' },
];

// Added MOCK_PLANS to fix error in components/Plans.tsx
export const MOCK_PLANS: Plan[] = [
  { id: 'P-1', name: 'Monthly Coffee Club', interval: 'month', intervalCount: 1, discountPercentage: 15, activeCount: 840 },
  { id: 'P-2', name: 'Bi-Weekly Freshness', interval: 'week', intervalCount: 2, discountPercentage: 20, activeCount: 320 },
  { id: 'P-3', name: 'Quarterly Stockpile', interval: 'month', intervalCount: 3, discountPercentage: 10, activeCount: 124 },
];

// Added MOCK_SUBSCRIPTIONS to fix error in components/Subscriptions.tsx
export const MOCK_SUBSCRIPTIONS: Subscription[] = [
  { id: 'S-1', customerName: 'Alice Johnson', email: 'alice@example.com', status: SubscriptionStatus.ACTIVE, planName: 'Monthly Coffee Club', nextBilling: '2024-06-10', mrr: 24.99 },
  { id: 'S-2', customerName: 'Bob Smith', email: 'bob@example.com', status: SubscriptionStatus.PAUSED, planName: 'Bi-Weekly Freshness', nextBilling: '2024-05-24', mrr: 19.99 },
  { id: 'S-3', customerName: 'Charlie Brown', email: 'charlie@example.com', status: SubscriptionStatus.CANCELLED, planName: 'Quarterly Stockpile', nextBilling: 'N/A', mrr: 0.00 },
];

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: (props: any) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6v7.5m16.5-7.5v7.5m-16.5 4.5v3.75c0 .414.336.75.75.75h15c.414 0 .75-.336.75-.75V16.5m-16.5-4.5h16.5M3.75 6a2.25 2.25 0 0 1 2.25-2.25h12a2.25 2.25 0 0 1 2.25 2.25m-16.5 4.5h16.5" /></svg> },
  { id: 'reviews', label: 'Manage Reviews', icon: (props: any) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" /></svg> },
  { id: 'gallery', label: 'Visual Proof', icon: (props: any) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" /></svg> },
  { id: 'insights', label: 'AI Sentiment', icon: (props: any) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" /></svg> },
  { id: 'settings', label: 'Settings', icon: (props: any) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M10.343 3.94c.09-.542.56-.94 1.11-.94h1.093c.55 0 1.02.398 1.11.94l.149.894c.07.424.384.764.78.93.398.164.855.142 1.205-.108l.737-.527a1.125 1.125 0 0 1 1.45.12l.773.774a1.125 1.125 0 0 1 .12 1.45l-.527.737c-.25.35-.272.806-.107 1.204.165.397.505.71.93.78l.894.15c.542.09.94.56.94 1.11v1.094c0 .55-.398 1.02-.94 1.11l-.894.149c-.424.07-.764.383-.929.78-.165.398-.143.854.107 1.204l.527.738a1.125 1.125 0 0 1-.12 1.45l-.774.773a1.125 1.125 0 0 1-1.449.12l-.738-.527c-.35-.25-.806-.272-1.203-.107-.397.165-.71.505-.781.929l-.149.894c-.09.542-.56.94-1.11.94h-1.094c-.55 0-1.019-.398-1.11-.94l-.148-.894c-.071-.424-.384-.764-.781-.93-.398-.164-.854-.142-1.204.108l-.738.527a1.125 1.125 0 0 1-1.45-.12l-.773-.774a1.125 1.125 0 0 1-.12-1.45l.527-.737c.25-.35.273-.806.108-1.204-.165-.397-.505-.71-.93-.78l-.894-.15c-.542-.09-.94-.56-.94-1.11v-1.094c0-.55.398-1.02.94-1.11l.894-.149c.424-.07.765-.383.93-.78.165-.398.143-.854-.107-1.204l-.527-.738a1.125 1.125 0 0 1 .12-1.45l.774-.773a1.125 1.125 0 0 1 1.45-.12l.737.527c.35.25.807.272 1.204.107.397-.165.71-.505.78-.929l.15-.894Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg> },
];
