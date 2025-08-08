import { useQuery } from "@tanstack/react-query";
import { Coins } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const cryptoIcons = {
  BTC: { bg: "bg-orange-500", symbol: "₿" },
  ETH: { bg: "bg-blue-500", symbol: "Ξ" },
  LTC: { bg: "bg-gray-400", symbol: "Ł" },
  DOGE: { bg: "bg-yellow-500", symbol: "Ð" },
};

export default function LivePrices() {
  const { data: cryptocurrencies, isLoading } = useQuery({
    queryKey: ["/api/cryptocurrencies"],
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  if (isLoading) {
    return (
      <Card className="bg-dark-800 rounded-xl border-dark-700">
        <CardHeader className="pb-6">
          <h3 className="text-lg font-semibold flex items-center">
            <Coins className="w-5 h-5 mr-2 text-amber-400" />
            Live Prices
          </h3>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse flex items-center justify-between p-3 bg-dark-700/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-dark-600 rounded-full"></div>
                  <div>
                    <div className="h-4 bg-dark-600 rounded w-16 mb-1"></div>
                    <div className="h-3 bg-dark-600 rounded w-10"></div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="h-4 bg-dark-600 rounded w-20 mb-1"></div>
                  <div className="h-3 bg-dark-600 rounded w-12"></div>
                </div>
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
        <h3 className="text-lg font-semibold flex items-center">
          <Coins className="w-5 h-5 mr-2 text-amber-400" />
          Live Prices
        </h3>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-4">
          {cryptocurrencies && Array.isArray(cryptocurrencies) ? cryptocurrencies.map((crypto: any) => {
            const icon = cryptoIcons[crypto.symbol as keyof typeof cryptoIcons];
            const priceChange = parseFloat(crypto.priceChange24h);
            const isPositive = priceChange >= 0;
            
            return (
              <div 
                key={crypto.symbol} 
                className="flex items-center justify-between p-3 bg-dark-700/50 rounded-lg hover:bg-dark-700 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 ${icon?.bg || 'bg-gray-500'} rounded-full flex items-center justify-center`}>
                    <span className="text-xs font-bold">{icon?.symbol || crypto.symbol[0]}</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium">{crypto.name}</p>
                    <p className="text-xs text-slate-400">{crypto.symbol}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">
                    ${parseFloat(crypto.currentPrice).toLocaleString()}
                  </p>
                  <p className={`text-xs ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                    {isPositive ? '+' : ''}{priceChange.toFixed(2)}%
                  </p>
                </div>
              </div>
            );
          }) : <p className="text-slate-400">No data available</p>}
        </div>
        
        <Button 
          variant="outline" 
          className="w-full mt-4 text-blue-400 border-blue-500/20 hover:bg-blue-500/10"
        >
          View All Prices
        </Button>
      </CardContent>
    </Card>
  );
}
