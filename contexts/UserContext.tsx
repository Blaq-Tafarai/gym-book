import { Booking, User, Wallet, WalletTransaction } from '@/types';
import createContextHook from '@nkzw/create-context-hook';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useMemo, useState } from 'react';

export type UserContextType = {
  user: User | null;
  isAuthenticated: boolean;
  bookings: Booking[];
  wallet: Wallet;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (updates: Partial<User>) => Promise<void>;
  addBooking: (booking: Booking) => void;
  cancelBooking: (bookingId: string) => void;
  addWalletFunds: (amount: number) => void;
  deductWalletFunds: (amount: number, description: string) => void;
  isLoading: boolean;
};

const STORAGE_KEYS = {
  USER: '@fitness_user',
  BOOKINGS: '@fitness_bookings',
  WALLET: '@fitness_wallet',
} as const;

export const [UserProvider, useUser] = createContextHook(() => {
  const [user, setUser] = useState<User | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [wallet, setWallet] = useState<Wallet>({ balance: 0, transactions: [] });
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const loadUserData = useCallback(async () => {
    try {
      const [userData, bookingsData, walletData] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.USER),
        AsyncStorage.getItem(STORAGE_KEYS.BOOKINGS),
        AsyncStorage.getItem(STORAGE_KEYS.WALLET),
      ]);

      if (userData) setUser(JSON.parse(userData));
      if (bookingsData) setBookings(JSON.parse(bookingsData));
      if (walletData) setWallet(JSON.parse(walletData));
    } catch (error) {
      console.error('Failed to load user data:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUserData();
  }, [loadUserData]);

  const login = useCallback(async (email: string, password: string) => {
    const isAdmin = email.includes('admin');
    const mockUser: User = {
      id: 'u1',
      email,
      name: isAdmin ? 'Admin User' : 'John Doe',
      fitnessGoal: 'general_fitness',
      role: isAdmin ? 'admin' : 'user',
      status: 'active',
    };
    setUser(mockUser);
    await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(mockUser));
  }, []);

  const signup = useCallback(async (email: string, password: string, name: string) => {
    const mockUser: User = {
      id: `u${Date.now()}`,
      email,
      name,
    };
    setUser(mockUser);
    await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(mockUser));
  }, []);

  const logout = useCallback(async () => {
    setUser(null);
    setBookings([]);
    setWallet({ balance: 0, transactions: [] });
    await AsyncStorage.multiRemove([
      STORAGE_KEYS.USER,
      STORAGE_KEYS.BOOKINGS,
      STORAGE_KEYS.WALLET,
    ]);
  }, []);

  const updateProfile = useCallback(async (updates: Partial<User>) => {
    if (!user) return;
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(updatedUser));
  }, [user]);

  const addBooking = useCallback(async (booking: Booking) => {
    const updatedBookings = [...bookings, booking];
    setBookings(updatedBookings);
    await AsyncStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(updatedBookings));
  }, [bookings]);

  const cancelBooking = useCallback(async (bookingId: string) => {
    const updatedBookings = bookings.map((b) =>
      b.id === bookingId ? { ...b, status: 'cancelled' as const } : b
    );
    setBookings(updatedBookings);
    await AsyncStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(updatedBookings));
  }, [bookings]);

  const addWalletFunds = useCallback(async (amount: number) => {
    const transaction: WalletTransaction = {
      id: `txn${Date.now()}`,
      type: 'credit',
      amount,
      description: 'Wallet top-up',
      date: new Date(),
      status: 'completed',
    };
    const updatedWallet: Wallet = {
      balance: wallet.balance + amount,
      transactions: [transaction, ...wallet.transactions],
    };
    setWallet(updatedWallet);
    await AsyncStorage.setItem(STORAGE_KEYS.WALLET, JSON.stringify(updatedWallet));
  }, [wallet]);

  const deductWalletFunds = useCallback(async (amount: number, description: string) => {
    if (wallet.balance < amount) {
      throw new Error('Insufficient wallet balance');
    }
    const transaction: WalletTransaction = {
      id: `txn${Date.now()}`,
      type: 'debit',
      amount,
      description,
      date: new Date(),
      status: 'completed',
    };
    const updatedWallet: Wallet = {
      balance: wallet.balance - amount,
      transactions: [transaction, ...wallet.transactions],
    };
    setWallet(updatedWallet);
    await AsyncStorage.setItem(STORAGE_KEYS.WALLET, JSON.stringify(updatedWallet));
  }, [wallet]);

  return useMemo(() => ({
    user,
    isAuthenticated: !!user,
    bookings,
    wallet,
    login,
    signup,
    logout,
    updateProfile,
    addBooking,
    cancelBooking,
    addWalletFunds,
    deductWalletFunds,
    isLoading,
  }), [user, bookings, wallet, login, signup, logout, updateProfile, addBooking, cancelBooking, addWalletFunds, deductWalletFunds, isLoading]);
});