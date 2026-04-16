import { create } from "zustand";

interface TransactionStore {
  selectedTransaction: any;
  setSelectedTransaction: (data: any) => void;
}

export const useTransactionStore = create<TransactionStore>((set) => ({
  selectedTransaction: null,
  setSelectedTransaction: (data) => set({ selectedTransaction: data }),
}));