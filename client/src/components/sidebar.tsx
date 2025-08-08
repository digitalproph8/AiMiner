import { Link, useLocation } from "wouter";
import { Cpu, LayoutDashboard, Calculator, Activity, BrainCircuit, DollarSign, Settings } from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard, current: true },
  { name: "Mining Calculator", href: "/calculator", icon: Calculator, current: false },
  { name: "Performance Monitor", href: "/monitor", icon: Activity, current: false },
  { name: "AI Predictions", href: "/predictions", icon: BrainCircuit, current: false },
  { name: "Cost Analysis", href: "/costs", icon: DollarSign, current: false },
  { name: "Settings", href: "/settings", icon: Settings, current: false },
];

export default function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="hidden lg:flex lg:flex-col w-64 bg-dark-800 border-r border-dark-700">
      <div className="flex items-center px-6 py-4 border-b border-dark-700">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <Cpu className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold">AI Mining Pro</span>
        </div>
      </div>
      
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.href;
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center px-3 py-2 rounded-lg transition-colors ${
                isActive
                  ? "text-blue-400 bg-blue-500/10 border border-blue-500/20"
                  : "text-slate-300 hover:text-white hover:bg-dark-700"
              }`}
            >
              <Icon className="w-5 h-5 mr-3" />
              {item.name}
            </Link>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-dark-700">
        <div className="flex items-center space-x-3">
          <img 
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=40&h=40" 
            alt="User profile" 
            className="w-10 h-10 rounded-full"
          />
          <div>
            <p className="text-sm font-medium">John Miner</p>
            <p className="text-xs text-slate-400">Pro Plan</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
