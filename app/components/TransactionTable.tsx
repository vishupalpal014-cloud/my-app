import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Transaction = {
  id: string;
  amount: number;
  status: string;
};

export default function TransactionTable({
  data,
}: {
  data: Transaction[];
}) {
  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
      <table className="w-full text-sm text-white">
        <thead className="bg-white/5 border-b border-white/10">
          <tr>
            <th className="px-6 py-4 text-left font-medium text-zinc-300">
              Transaction ID
            </th>
            <th className="px-6 py-4 text-left font-medium text-zinc-300">
              Amount
            </th>
            <th className="px-6 py-4 text-left font-medium text-zinc-300">
              Status
            </th>
          </tr>
        </thead>

        <tbody>
          {data.map((item) => (
            <tr
              key={item.id}
              className="border-b border-white/5 hover:bg-white/5 transition"
            >
              <td className="px-6 py-4">
                <Link
                  href={`/transactions/${item.id}`}
                  className="flex items-center gap-2 text-white hover:text-zinc-300 transition"
                >
                  {item.id}
                  <ArrowUpRight size={16} />
                </Link>
              </td>

              <td className="px-6 py-4 text-zinc-300">
                ₹{item.amount}
              </td>

              <td className="px-6 py-4">
                <span className="inline-flex rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                  {item.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}