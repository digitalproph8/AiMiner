import { useEffect } from "react";
import Sidebar from "@/components/sidebar";
import Header from "@/components/header";
import MetricsCards from "@/components/metrics-cards";
import ProfitabilityChart from "@/components/profitability-chart";
import AiPredictions from "@/components/ai-predictions";
import MiningCalculator from "@/components/mining-calculator";
import LivePrices from "@/components/live-prices";
import MiningRigsTable from "@/components/mining-rigs-table";
import MobileNavigation from "@/components/mobile-navigation";

export default function Dashboard() {
  useEffect(() => {
    // Add dark class to document element
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="flex h-screen bg-dark-900 text-slate-100">
      <Sidebar />
      
      <main className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <div className="flex-1 overflow-auto p-6">
          <MetricsCards />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <ProfitabilityChart />
            <AiPredictions />
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <MiningCalculator />
            <LivePrices />
          </div>
          
          <MiningRigsTable />
        </div>
      </main>
      
      <MobileNavigation />
    </div>
  );
}
