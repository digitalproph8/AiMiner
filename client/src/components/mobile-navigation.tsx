import { LayoutDashboard, Calculator, Activity, BrainCircuit } from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";

const mobileNavItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Calculator", href: "/calculator", icon: Calculator },
  { name: "Monitor", href: "/monitor", icon: Activity },
  { name: "AI", href: "/predictions", icon: BrainCircuit },
];

export default function MobileNavigation() {
  const [location] = useLocation();

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-dark-800 border-t border-dark-700 px-4 py-2">
      <div className="flex items-center justify-around">
        {mobileNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.href;
          
          return (
            <Button
              key={item.name}
              variant="ghost"
              className={`flex flex-col items-center p-2 ${
                isActive ? 'text-blue-400' : 'text-slate-400'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs mt-1">{item.name}</span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
