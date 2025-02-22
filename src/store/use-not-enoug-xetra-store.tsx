import { create } from "zustand";

interface NotEnoughXetraStore {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

export const useNotEnoughXetraStore = create<NotEnoughXetraStore>(
  (set) => ({
    isOpen: false,
    open: () => set({ isOpen: true }),
    close: () => set({ isOpen: false }),
  })
);