import Card from "../ui/Card";

const recentTransactions = [
  { id: "TXN001", amount: "₹2400", status: "Success" },
  { id: "TXN002", amount: "₹5200", status: "Pending" },
];

export default function RecentTransactions() {
  return (
    <Card>
      <h2 className="text-lg font-semibold text-white mb-4">
        Recent Transactions
      </h2>

      <div className="space-y-3">
        {recentTransactions.map((tx) => (
          <div
            key={tx.id}
            className="flex justify-between rounded-2xl border border-white/5 bg-white/[0.03] px-4 py-3 text-white"
          >
            <span>{tx.id}</span>
            <span>{tx.amount}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}