export interface Stream {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  duration: number;
  viewCount: number;
  createdAt: string;
  status: 'live' | 'ended' | 'scheduled';
  isPublic: boolean;
  sharedTo: string[];
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  message: string;
  timestamp: string;
}

export interface Friend {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  isOnline: boolean;
  isStreaming: boolean;
}

export interface Payment {
  id: string;
  amount: number;
  plan: string;
  date: string;
  status: 'completed' | 'pending' | 'failed';
  invoiceUrl?: string;
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  features: string[];
  popular?: boolean;
}