import Button from "../ui/Button";
import Card from "../ui/Card";

export default function QuickActions() {
  return (
    <Card>
      <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
      <div className="space-y-3">
        <Button className="w-full">Create Refund</Button>
        <Button className="w-full bg-white/10 text-white border border-white/10">
          Export Report
        </Button>
      </div>
    </Card>
  );
}