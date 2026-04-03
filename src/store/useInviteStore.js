import { create } from 'zustand';

export const useInviteStore = create((set) => ({
  isOpened: false,
  openInvite: () => set({ isOpened: true }),
}));

// No other default exports should be here!