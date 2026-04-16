import { transactions } from "../lib/data";

export const getTransactions = async () => {
  return Promise.resolve(transactions);
};

export const getTransactionById = async (id: string) => {
  return Promise.resolve(
    transactions.find((item) => item.id === id)
  );
};