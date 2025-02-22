import { create } from "zustand";

interface DeleteData {
  id: string;
  title: string;
  address: string;
  isSuccess?: boolean;
}

interface DeleteState extends DeleteData {
  setDeleteData: (data: DeleteData) => void;
  reset: () => void;
  setSuccess: () => void;
}

const initialState: DeleteData = {
  id: "",
  title: "",
  address: "",
  isSuccess: false,
};

export const useDeleteStore = create<DeleteState>((set) => ({
  ...initialState,
  setDeleteData: (data) => set((state) => ({ ...state, ...data })),
  reset: () => set(initialState),
  setSuccess: () => set((state) => ({ ...state, isSuccess: true })),
}));
