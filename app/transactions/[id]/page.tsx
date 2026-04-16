import { transactions } from "../../lib/data";
import { BadgeIndianRupee, CircleCheckBig, Hash } from "lucide-react";

type Props = {
  params: {
    id: string;
  };
};

export default function TransactionDetail({ params }: Props) {
  const tx = transactions.find(
    (item: { id: string; amount: number; status: string }) =>
      item.id === params.id
  );

  if (!tx) {
    return (
      <div className="min-h-screen flex items-center justify-center text-zinc-400 bg-gradient-to-br from-zinc-950 via-zinc-900 to-black">
        Transaction not found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-black text-white p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight">
            Transaction Details
          </h1>
          <p className="text-zinc-400 mt-2 text-sm">
            Complete transaction overview with payment metadata.
          </p>
        </div>

        {/* Premium Card */}
        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl p-8 space-y-6">
          <div className="flex items-center gap-3">
            <Hash className="w-5 h-5 text-zinc-400" />
            <p className="text-zinc-300">
              <span className="text-white font-medium">ID:</span> {tx.id}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <BadgeIndianRupee className="w-5 h-5 text-zinc-400" />
            <p className="text-zinc-300">
              <span className="text-white font-medium">Amount:</span> ₹
              {tx.amount}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <CircleCheckBig className="w-5 h-5 text-zinc-400" />
            <p className="text-zinc-300">
              <span className="text-white font-medium">Status:</span>{" "}
              <span className="inline-flex rounded-full bg-emerald-500/20 px-3 py-1 text-sm text-emerald-400 border border-emerald-500/20">
                {tx.status}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}