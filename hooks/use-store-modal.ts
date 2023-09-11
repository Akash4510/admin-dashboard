import { create } from 'zustand';

interface useStoreModalStore {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

export const useStoreModal = create<useStoreModalStore>((set) => ({
  isOpen: false,
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
}));
