import { create } from "zustand";

interface UpdateData {
  id: string;
  title: string;
  description: string;
  categories: string[];
  imgUrl: string;
  isUpdate: boolean;
}

interface UpdateState extends UpdateData {
  setField: (field: keyof UpdateData, value: any) => void;
  setUpdateData: (data: UpdateData) => void;
  setIsUpdate: () => void;
  reset: () => void;
}

const initialState: UpdateData = {
  id: "",
  title: "",
  description: "",
  categories: [],
  imgUrl: "",
  isUpdate: false,
};

export const useUpdateStore = create<UpdateState>((set) => ({
  ...initialState,
  setField: (field, value) => set((state) => ({ ...state, [field]: value })),
  setUpdateData: (data) => set((state) => ({ ...state, ...data })),
  setIsUpdate: () => set((state) => ({ ...state, isUpdate: true })),
  reset: () => set(initialState),
}));
