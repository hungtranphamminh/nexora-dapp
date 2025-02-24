import { create } from "zustand";

interface NotEnoughTokenStore {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

export const useNotEnoughTokenStore = create<NotEnoughTokenStore>((set) => ({
  isOpen: false,
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
}));
