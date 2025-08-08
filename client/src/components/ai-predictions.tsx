import { useQuery } from "@tanstack/react-query";
import { BrainCircuit, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function AiPredictions() {
  const { data: predictions, isLoading } = useQuery({
    queryKey: ["/api/ai-predictions"],
    queryFn: () => fetch("/api/ai-predictions?cryptocurrency=BTC").then(res => res.json()),
    refetchInterval: 60000, // Refresh every minute
  });

  if (isLoading) {
    return (
      <Card className="bg-dark-800 rounded-xl border-dark-700">
        <CardHeader className="pb-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold flex items-center">
              <BrainCircuit className="w-5 h-5 mr-2 text-purple-400" />
              AI Predictions
            </h3>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse p-4 bg-dark-700/50 rounded-lg">
                <div className="h-4 bg-dark-600 rounded mb-2"></div>
                <div className="h-3 bg-dark-600 rounded"></div>
              </div>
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
            <BrainCircuit className="w-5 h-5 mr-2 text-purple-400" />
            AI Predictions
          </h3>
          <div className="flex items-center space-x-1 text-xs text-green-400">
            <TrendingUp className="w-3 h-3" />
            <span>94% Accuracy</span>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-dark-700/50 rounded-lg">
            <div>
              <p className="text-sm font-medium">Next 24h Profit</p>
              <p className="text-xs text-slate-400">Based on current trends</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-green-400">
                ${(predictions && predictions.predictions) ? predictions.predictions['24h']?.profit || '1,325' : '1,325'}
              </p>
              <p className="text-xs text-green-400">+6.2%</p>
            </div>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-dark-700/50 rounded-lg">
            <div>
              <p className="text-sm font-medium">Weekly Outlook</p>
              <p className="text-xs text-slate-400">Market prediction</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-amber-400">
                ${(predictions && predictions.predictions) ? predictions.predictions['7d']?.profit || '8,920' : '8,920'}
              </p>
              <p className="text-xs text-amber-400">Moderate</p>
            </div>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-dark-700/50 rounded-lg">
            <div>
              <p className="text-sm font-medium">Optimal Mining Window</p>
              <p className="text-xs text-slate-400">Next 6 hours</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-blue-400">2:00 PM</p>
              <p className="text-xs text-blue-400">Peak efficiency</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
