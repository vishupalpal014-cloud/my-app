import Link from "next/link";
import { LayoutDashboard, Receipt, RefreshCcw } from "lucide-react";

export default function Sidebar() {
  const menuItems = [
    {
      name: "Dashboard",
      href: "/",
      icon: <LayoutDashboard size={18} />,
    },
    {
      name: "Transactions",
      href: "/transactions",
      icon: <Receipt size={18} />,
    },
    {
      name: "Refunds",
      href: "/refunds",
      icon: <RefreshCcw size={18} />,
    },
  ];

  return (
    <aside className="w-72 min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-900 to-black text-white border-r border-white/10 shadow-2xl">
      <div className="p-6">
        <h1 className="text-xl font-semibold tracking-wide text-white/90 mb-8">
          Payment Panel
        </h1>

        <nav className="space-y-3">
          {menuItems.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              className="group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-zinc-300 transition-all duration-300 hover:bg-white/10 hover:text-white hover:shadow-lg hover:translate-x-1"
            >
              <span className="text-zinc-400 group-hover:text-white transition">
                {item.icon}
              </span>
              {item.name}
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  );
}