import { create } from 'zustand';

interface AppState {
  isMobileMenuOpen: boolean;
  toggleMobileMenu: () => void;
  closeMobileMenu: () => void;
  
  // Lead Generation State
  isLeadModalOpen: boolean;
  openLeadModal: () => void;
  closeLeadModal: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  isMobileMenuOpen: false,
  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
  closeMobileMenu: () => set({ isMobileMenuOpen: false }),

  isLeadModalOpen: false,
  openLeadModal: () => set({ isLeadModalOpen: true }),
  closeLeadModal: () => set({ isLeadModalOpen: false }),
}));
