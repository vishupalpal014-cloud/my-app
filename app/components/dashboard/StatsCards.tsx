import Card from "../ui/Card";

const stats = [
  { title: "Total Volume", value: "₹12,45,000" },
  { title: "Transactions", value: "1,248" },
  { title: "Refunds", value: "82" },
  { title: "Success Rate", value: "98.4%" },
];

export default function StatsCards() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => (
        <Card key={item.title}>
          <p className="text-zinc-400 text-sm">{item.title}</p>
          <h2 className="mt-3 text-2xl font-semibold text-white">
            {item.value}
          </h2>
        </Card>
      ))}
    </div>
  );
}