import { Stream, Friend, Payment, Plan } from '../types';

export const mockStreams: Stream[] = [
  {
    id: '1',
    title: 'Creative Coding Session',
    description: 'Building a beautiful animation with React and Framer Motion',
    thumbnailUrl: 'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=400',
    duration: 3600,
    viewCount: 245,
    createdAt: '2024-01-15T10:00:00Z',
    status: 'ended',
    isPublic: true,
    sharedTo: ['youtube'],
  },
  {
    id: '2',
    title: 'Music Production Live',
    description: 'Creating beats and mixing tracks in real time',
    thumbnailUrl: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=400',
    duration: 5400,
    viewCount: 892,
    createdAt: '2024-01-12T14:30:00Z',
    status: 'ended',
    isPublic: true,
    sharedTo: ['youtube', 'vimeo'],
  },
  {
    id: '3',
    title: 'Game Development Stream',
    description: 'Building a 2D platformer with Unity',
    thumbnailUrl: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=400',
    duration: 0,
    viewCount: 0,
    createdAt: '2024-01-20T16:00:00Z',
    status: 'scheduled',
    isPublic: true,
    sharedTo: [],
  },
];

export const mockFriends: Friend[] = [
  {
    id: '1',
    name: 'Alex Johnson',
    email: 'alex@example.com',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
    isOnline: true,
    isStreaming: false,
  },
  {
    id: '2',
    name: 'Sarah Chen',
    email: 'sarah@example.com',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150',
    isOnline: true,
    isStreaming: true,
  },
  {
    id: '3',
    name: 'Mike Rodriguez',
    email: 'mike@example.com',
    isOnline: false,
    isStreaming: false,
  },
];

export const mockPayments: Payment[] = [
  {
    id: '1',
    amount: 19.99,
    plan: 'Basic Plan',
    date: '2024-01-01',
    status: 'completed',
    invoiceUrl: '#',
  },
  {
    id: '2',
    amount: 19.99,
    plan: 'Basic Plan',
    date: '2023-12-01',
    status: 'completed',
    invoiceUrl: '#',
  },
  {
    id: '3',
    amount: 19.99,
    plan: 'Basic Plan',
    date: '2023-11-01',
    status: 'completed',
    invoiceUrl: '#',
  },
];

export const plans: Plan[] = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    features: [
      'View streams from friends',
      'Basic profile',
      'Comment on streams',
      'RSS feed access',
    ],
  },
  {
    id: 'basic',
    name: 'Basic',
    price: 19.99,
    features: [
      'Everything in Free',
      'Stream up to 720p',
      'Share to 1 platform',
      '5 hours of streaming per month',
      'Basic analytics',
    ],
    popular: true,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 39.99,
    features: [
      'Everything in Basic',
      'Stream up to 1080p',
      'Share to all platforms',
      '20 hours of streaming per month',
      'Advanced analytics',
      'Custom thumbnails',
      'Priority support',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 79.99,
    features: [
      'Everything in Pro',
      'Stream up to 4K',
      'Unlimited streaming',
      'White-label options',
      'Advanced customization',
      'Dedicated support',
      'Early access to features',
    ],
  },
];