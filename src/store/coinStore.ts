import { create } from "zustand";

interface CoinStoreState {
  page: number;
  perPage: number;
  isUpdating: boolean;
  setPage: (page: number) => void;
  setPerPage: (perPage: number) => void;
  setIsUpdating: (flag: boolean) => void;
}

export const useCoinStore = create<CoinStoreState>((set) => ({
  page: 1,
  perPage: 10,
  isUpdating: false,
  setPage: (page) => set({ page }),
  setPerPage: (perPage) => set({ perPage }),
  setIsUpdating: (isUpdating) => set({ isUpdating }),
}));
