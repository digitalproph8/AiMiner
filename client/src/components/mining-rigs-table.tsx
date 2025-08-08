import { useQuery } from "@tanstack/react-query";
import { Server, Eye, Settings, Cpu } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function MiningRigsTable() {
  const { data: rigs, isLoading } = useQuery({
    queryKey: ["/api/mining-rigs"],
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  if (isLoading) {
    return (
      <Card className="bg-dark-800 rounded-xl border-dark-700">
        <CardHeader className="pb-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold flex items-center">
              <Server className="w-5 h-5 mr-2 text-green-400" />
              Mining Rigs Performance
            </h3>
          </div>
        </CardHeader>
        <CardContent>
          <div className="animate-pulse space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 bg-dark-700/50 rounded"></div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-dark-800 rounded-xl border-dark-700">
      <CardHeader className="pb-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold flex items-center">
            <Server className="w-5 h-5 mr-2 text-green-400" />
            Mining Rigs Performance
          </h3>
          <Button 
            variant="outline" 
            size="sm"
            className="text-blue-400 border-blue-500/20 hover:bg-blue-500/10"
          >
            Add Rig
          </Button>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-dark-700">
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Rig Name</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Status</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Hash Rate</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Temperature</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Power Usage</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Daily Profit</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-700">
              {rigs && Array.isArray(rigs) ? rigs.map((rig: any) => (
                <tr key={rig.id} className="hover:bg-dark-700/50 transition-colors">
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        rig.isOnline ? 'bg-green-500/10' : 'bg-red-500/10'
                      }`}>
                        <Cpu className={`w-5 h-5 ${
                          rig.isOnline ? 'text-green-400' : 'text-red-400'
                        }`} />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{rig.name}</p>
                        <p className="text-xs text-slate-400">{rig.model}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <Badge variant={rig.isOnline ? "default" : "destructive"} className={
                      rig.isOnline 
                        ? "bg-green-500/10 text-green-400 border-green-500/20" 
                        : "bg-red-500/10 text-red-400 border-red-500/20"
                    }>
                      <div className={`w-1 h-1 ${rig.isOnline ? 'bg-green-400' : 'bg-red-400'} rounded-full mr-1`}></div>
                      {rig.isOnline ? 'Online' : 'Offline'}
                    </Badge>
                  </td>
                  <td className="py-4 px-4 text-sm">
                    {rig.isOnline ? `${rig.hashRate} TH/s` : '-- TH/s'}
                  </td>
                  <td className="py-4 px-4">
                    <span className={`text-sm ${
                      rig.temperature ? (
                        parseFloat(rig.temperature) > 70 ? 'text-red-400' : 'text-amber-400'
                      ) : 'text-slate-500'
                    }`}>
                      {rig.temperature ? `${rig.temperature}°C` : '--°C'}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-sm">
                    {rig.isOnline ? `${rig.powerConsumption}W` : '0W'}
                  </td>
                  <td className="py-4 px-4 text-sm text-green-400">
                    ${rig.dailyProfit}
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm" className="p-1 text-slate-400 hover:text-white">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="p-1 text-slate-400 hover:text-white">
                        <Settings className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              )) : <tr><td colSpan={7} className="text-center py-4 text-slate-400">No rigs available</td></tr>}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
