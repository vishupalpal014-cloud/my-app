import {
  Wallet,
  IndianRupee,
  RefreshCcw,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";

const stats = [
  {
    title: "Total Volume",
    value: "₹12,45,000",
    icon: <IndianRupee className="w-5 h-5" />,
    growth: "+12.5%",
  },
  {
    title: "Transactions",
    value: "1,248",
    icon: <Wallet className="w-5 h-5" />,
    growth: "+8.2%",
  },
  {
    title: "Refunds",
    value: "82",
    icon: <RefreshCcw className="w-5 h-5" />,
    growth: "+2.1%",
  },
  {
    title: "Success Rate",
    value: "98.4%",
    icon: <TrendingUp className="w-5 h-5" />,
    growth: "+0.8%",
  },
];

const recentTransactions = [
  { id: "TXN001", amount: "₹2,400", status: "Success" },
  { id: "TXN002", amount: "₹5,200", status: "Pending" },
  { id: "TXN003", amount: "₹1,100", status: "Refunded" },
];

const page = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-black text-white p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">
          Dashboard Overview
        </h1>
        <p className="text-zinc-400 mt-2 text-sm">
          Monitor transactions, refunds, and payment success in real time.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((card, index) => (
          <div
            key={index}
            className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl p-6 hover:bg-white/[0.07] transition"
          >
            <div className="flex items-center justify-between">
              <span className="text-zinc-400 text-sm">{card.title}</span>
              <div className="rounded-2xl bg-white/10 p-3">
                {card.icon}
              </div>
            </div>

            <h2 className="mt-4 text-2xl font-semibold">{card.value}</h2>
            <p className="mt-2 text-xs text-emerald-400">{card.growth}</p>
          </div>
        ))}
      </div>

      {/* Bottom Section */}
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Recent Transactions */}
        <div className="lg:col-span-2 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl p-6">
          <h2 className="text-lg font-semibold mb-4">
            Recent Transactions
          </h2>

          <div className="space-y-4">
            {recentTransactions.map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/[0.03] px-4 py-3 hover:bg-white/[0.05] transition"
              >
                <div>
                  <p className="font-medium">{tx.id}</p>
                  <p className="text-xs text-zinc-400">{tx.status}</p>
                </div>

                <div className="flex items-center gap-3">
                  <span>{tx.amount}</span>
                  <ArrowUpRight size={16} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl p-6">
          <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>

          <div className="space-y-3">
            <button className="w-full rounded-2xl bg-white text-black py-3 font-medium hover:scale-[1.02] transition">
              Create Refund
            </button>
            <button className="w-full rounded-2xl border border-white/10 bg-white/5 py-3 font-medium hover:bg-white/10 transition">
              Export Report
            </button>
            <button className="w-full rounded-2xl border border-white/10 bg-white/5 py-3 font-medium hover:bg-white/10 transition">
              View Analytics
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;