export default function RefundsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-black text-white p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight">
            Refund Management
          </h1>
          <p className="text-zinc-400 mt-2 text-sm">
            Process customer refunds securely with full transaction traceability.
          </p>
        </div>

        {/* Premium Card */}
        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl p-8">
          <form className="space-y-5">
            <div>
              <label className="block text-sm text-zinc-300 mb-2">
                Refund Amount
              </label>
              <input
                type="number"
                placeholder="Enter refund amount"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-zinc-500 outline-none focus:border-white/30 focus:ring-2 focus:ring-white/10 transition"
              />
            </div>

            <div>
              <label className="block text-sm text-zinc-300 mb-2">
                Refund Reason
              </label>
              <input
                type="text"
                placeholder="Enter refund reason"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-zinc-500 outline-none focus:border-white/30 focus:ring-2 focus:ring-white/10 transition"
              />
            </div>

            <button className="w-full rounded-2xl bg-white text-black font-medium py-3 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl">
              Submit Refund
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}