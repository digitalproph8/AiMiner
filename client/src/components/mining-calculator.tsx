import { useState } from "react";
import { Calculator, HelpCircle } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";

export default function MiningCalculator() {
  const [formData, setFormData] = useState({
    cryptocurrency: "BTC",
    hashRate: "2.4",
    powerConsumption: "1500",
    electricityCost: "0.12"
  });
  
  const [results, setResults] = useState<any>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const calculateProfitability = async () => {
    setIsCalculating(true);
    
    try {
      const response = await fetch('/api/calculate-profitability', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (!response.ok) throw new Error('Calculation failed');
      
      const data = await response.json();
      setResults(data);
      
      toast({
        title: "Profitability Calculated",
        description: "Mining profitability has been calculated successfully.",
      });
    } catch (error) {
      toast({
        title: "Calculation Error",
        description: "Failed to calculate profitability. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsCalculating(false);
    }
  };

  return (
    <div className="lg:col-span-2">
      <Card className="bg-dark-800 rounded-xl border-dark-700">
        <CardHeader className="pb-6">
          <h3 className="text-lg font-semibold flex items-center">
            <Calculator className="w-5 h-5 mr-2 text-blue-400" />
            Mining Calculator
          </h3>
        </CardHeader>
        
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="cryptocurrency" className="block text-sm font-medium mb-2">
                  Cryptocurrency
                </Label>
                <Select value={formData.cryptocurrency} onValueChange={(value) => handleInputChange('cryptocurrency', value)}>
                  <SelectTrigger className="bg-dark-700 border-dark-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-dark-700 border-dark-600">
                    <SelectItem value="BTC">Bitcoin (BTC)</SelectItem>
                    <SelectItem value="ETH">Ethereum (ETH)</SelectItem>
                    <SelectItem value="LTC">Litecoin (LTC)</SelectItem>
                    <SelectItem value="DOGE">Dogecoin (DOGE)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <div className="flex items-center mb-2">
                  <Label htmlFor="hashRate" className="text-sm font-medium">
                    Hash Rate (TH/s)
                  </Label>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="ghost" size="sm" className="ml-1 p-0 text-slate-400 hover:text-white">
                        <HelpCircle className="w-3 h-3" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Your mining rig's processing power</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <Input
                  id="hashRate"
                  type="number"
                  value={formData.hashRate}
                  onChange={(e) => handleInputChange('hashRate', e.target.value)}
                  className="bg-dark-700 border-dark-600 text-white focus:border-blue-500"
                  placeholder="2.4"
                />
              </div>
              
              <div>
                <Label htmlFor="powerConsumption" className="block text-sm font-medium mb-2">
                  Power Consumption (W)
                </Label>
                <Input
                  id="powerConsumption"
                  type="number"
                  value={formData.powerConsumption}
                  onChange={(e) => handleInputChange('powerConsumption', e.target.value)}
                  className="bg-dark-700 border-dark-600 text-white focus:border-blue-500"
                  placeholder="1500"
                />
              </div>
              
              <div>
                <Label htmlFor="electricityCost" className="block text-sm font-medium mb-2">
                  Electricity Cost ($/kWh)
                </Label>
                <Input
                  id="electricityCost"
                  type="number"
                  step="0.01"
                  value={formData.electricityCost}
                  onChange={(e) => handleInputChange('electricityCost', e.target.value)}
                  className="bg-dark-700 border-dark-600 text-white focus:border-blue-500"
                  placeholder="0.12"
                />
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="p-4 bg-dark-700/50 rounded-lg">
                <h4 className="text-sm font-medium mb-3">Estimated Returns</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-400">Daily:</span>
                    <span className="text-sm font-medium text-green-400">
                      ${results?.daily?.toFixed(2) || "45.23"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-400">Weekly:</span>
                    <span className="text-sm font-medium">
                      ${results?.weekly?.toFixed(2) || "316.61"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-400">Monthly:</span>
                    <span className="text-sm font-medium">
                      ${results?.monthly?.toFixed(2) || "1,356.90"}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-dark-600 pt-2">
                    <span className="text-sm text-slate-400">Electricity Cost:</span>
                    <span className="text-sm font-medium text-red-400">
                      -${results?.electricityCost?.toFixed(2) || "4.32"}/day
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-bold">Net Profit:</span>
                    <span className="text-sm font-bold text-green-400">
                      ${(results?.daily - results?.electricityCost)?.toFixed(2) || "40.91"}/day
                    </span>
                  </div>
                </div>
              </div>
              
              <Button 
                onClick={calculateProfitability}
                disabled={isCalculating}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white"
              >
                {isCalculating ? "Calculating..." : "Calculate Profitability"}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
