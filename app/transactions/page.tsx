"use client";

import { useEffect, useState } from "react";
import Loader from "@/app/components/common/Loader";
import EmptyState from "@/app/components/common/EmptyState";
import ErrorMessage from "@/app/components/common/ErrorMessage";
import TransactionTable from "@/app/components/TransactionTable";
import { getTransactions } from "@/app/services/payment.service";

type Transaction = {
  id: string;
  amount: number;
  status: string;
};

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const response = await getTransactions();
        setTransactions(response || []);
      } catch (err) {
        setError("Failed to fetch transactions");
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;
  if (!transactions.length) return <EmptyState />;

  return (
    <div className="p-6">
      <TransactionTable data={transactions} />
    </div>
  );
}