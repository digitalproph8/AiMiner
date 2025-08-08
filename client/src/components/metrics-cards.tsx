import { useQuery } from "@tanstack/react-query";
import { TrendingUp, Zap, Battery, Thermometer, ArrowUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface DashboardMetrics {
  dailyProfit: string;
  hashRate: string;
  efficiency: string;
  temperature: string;
  onlineRigs: number;
  totalRigs: number;
}

export default function MetricsCards() {
  const { data: metrics, isLoading } = useQuery<DashboardMetrics>({
    queryKey: ["/api/dashboard-metrics"],
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  if (isLoading || !metrics) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="bg-dark-800 border-dark-700">
            <CardContent className="p-6">
              <div className="animate-pulse">
                <div className="h-4 bg-dark-700 rounded mb-4"></div>
                <div className="h-8 bg-dark-700 rounded mb-2"></div>
                <div className="h-3 bg-dark-700 rounded"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const metricsData = [
    {
      title: "Daily Profit",
      value: `$${metrics?.dailyProfit || '0.00'}`,
      change: "+12.5%",
      icon: TrendingUp,
      iconColor: "text-blue-400",
      iconBg: "bg-blue-500/10",
      changeColor: "text-green-400",
    },
    {
      title: "Hash Rate",
      value: `${metrics?.hashRate || '0.00'} TH/s`,
      change: "24h avg",
      icon: Zap,
      iconColor: "text-amber-400",
      iconBg: "bg-amber-500/10",
      changeColor: "text-slate-400",
    },
    {
      title: "Efficiency",
      value: `${metrics?.efficiency || '0'}%`,
      change: "Optimal",
      icon: Battery,
      iconColor: "text-green-400",
      iconBg: "bg-green-500/10",
      changeColor: "text-green-400",
    },
    {
      title: "Temperature",
      value: `${metrics?.temperature || '0'}°C`,
      change: "High",
      icon: Thermometer,
      iconColor: "text-red-400",
      iconBg: "bg-red-500/10",
      changeColor: "text-red-400",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {metricsData.map((metric, index) => {
        const Icon = metric.icon;
        return (
          <Card key={index} className="bg-dark-800 rounded-xl border-dark-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 ${metric.iconBg} rounded-lg`}>
                  <Icon className={`w-5 h-5 ${metric.iconColor}`} />
                </div>
                <span className={`text-xs ${metric.changeColor} flex items-center`}>
                  {metric.changeColor === "text-green-400" && <ArrowUp className="w-3 h-3 mr-1" />}
                  {metric.change}
                </span>
              </div>
              <h3 className="text-2xl font-bold mb-1">{metric.value}</h3>
              <p className="text-sm text-slate-400">{metric.title}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
