
export enum ReviewStatus {
  PUBLISHED = 'Published',
  PENDING = 'Pending',
  HIDDEN = 'Hidden',
  SPAM = 'Spam'
}

// Added SubscriptionStatus enum to fix error in components/Subscriptions.tsx
export enum SubscriptionStatus {
  ACTIVE = 'Active',
  PAUSED = 'Paused',
  CANCELLED = 'Cancelled'
}

export interface Review {
  id: string;
  productName: string;
  customerName: string;
  rating: number;
  comment: string;
  status: ReviewStatus;
  sentiment: 'Positive' | 'Neutral' | 'Negative';
  hasMedia: boolean;
  mediaUrl?: string;
  createdAt: string;
}

export interface ReviewStats {
  averageRating: number;
  totalReviews: number;
  sentimentScore: number;
  photoReviewPercentage: number;
}

export interface AIReviewInsight {
  topic: string;
  summary: string;
  sentiment: string;
  actionableTip: string;
}

// Added Plan interface to support MOCK_PLANS in constants.tsx and components/Plans.tsx
export interface Plan {
  id: string;
  name: string;
  interval: string;
  intervalCount: number;
  discountPercentage: number;
  activeCount: number;
}

// Added Subscription interface to support MOCK_SUBSCRIPTIONS in constants.tsx and components/Subscriptions.tsx
export interface Subscription {
  id: string;
  customerName: string;
  email: string;
  status: SubscriptionStatus;
  planName: string;
  nextBilling: string;
  mrr: number;
}
