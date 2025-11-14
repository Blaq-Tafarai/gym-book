export type User = {
  id: string;
  email: string;
  name: string;
  age?: number;
  gender?: 'male' | 'female' | 'other';
  height?: number;
  weight?: number;
  fitnessGoal?: 'weight_loss' | 'muscle_gain' | 'general_fitness' | 'endurance';
  membershipPlan?: string;
  membershipExpiry?: Date;
  avatar?: string;
  role?: 'user' | 'admin' | 'super_admin';
  status?: 'active' | 'suspended' | 'pending';
};

export type Gym = {
  id: string;
  name: string;
  address: string;
  logo: string;
  banner: string;
  rating: number;
  services: string[];
  operatingHours: string;
  branches?: number;
};

export type Trainer = {
  id: string;
  name: string;
  avatar: string;
  specialization: string[];
  rating: number;
  experience: number;
};

export type FitnessClass = {
  id: string;
  name: string;
  description: string;
  gymId: string;
  gymName: string;
  trainer: Trainer;
  date: Date;
  duration: number;
  capacity: number;
  bookedSeats: number;
  image: string;
  type: 'yoga' | 'zumba' | 'weight_training' | 'cardio' | 'crossfit' | 'pilates';
};

export type Booking = {
  id: string;
  classId: string;
  userId: string;
  date: Date;
  status: 'upcoming' | 'completed' | 'cancelled';
  class: FitnessClass;
};

export type MembershipPlan = {
  id: string;
  name: string;
  duration: 'monthly' | 'quarterly' | 'yearly';
  price: number;
  originalPrice?: number;
  benefits: string[];
  popular?: boolean;
};

export type WalletTransaction = {
  id: string;
  type: 'credit' | 'debit';
  amount: number;
  description: string;
  date: Date;
  status: 'completed' | 'pending' | 'failed';
};

export type Wallet = {
  balance: number;
  transactions: WalletTransaction[];
};

export type ThemeMode = 'light' | 'dark';

export type AdminStats = {
  totalUsers: number;
  activeMembers: number;
  totalRevenue: number;
  upcomingClasses: number;
  todayBookings: number;
  cancelledToday: number;
};

export type AdminNotification = {
  id: string;
  title: string;
  message: string;
  type: 'all' | 'specific' | 'group';
  targetUsers?: string[];
  targetGroup?: string;
  scheduledDate?: Date;
  status: 'draft' | 'scheduled' | 'sent';
  createdAt: Date;
};

export type PaymentRecord = {
  id: string;
  userId: string;
  userName: string;
  amount: number;
  type: 'membership' | 'wallet_topup' | 'booking' | 'refund';
  paymentMethod: 'upi' | 'card' | 'netbanking' | 'wallet';
  status: 'completed' | 'pending' | 'failed';
  date: Date;
  planId?: string;
};