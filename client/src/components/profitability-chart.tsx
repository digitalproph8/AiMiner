import { useEffect, useRef } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ProfitabilityChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Dynamically import Chart.js to avoid SSR issues
    import('chart.js/auto').then(({ default: Chart }) => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Destroy existing chart if it exists
      if (Chart.getChart(ctx)) {
        Chart.getChart(ctx)?.destroy();
      }

      const chart = new Chart(ctx, {
        type: 'line',
        data: {
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          datasets: [{
            label: 'Daily Profit ($)',
            data: [1200, 1150, 1300, 1250, 1400, 1350, 1247],
            borderColor: '#3B82F6',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            borderWidth: 2,
            fill: true,
            tension: 0.4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: false
            }
          },
          scales: {
            x: {
              grid: {
                color: 'rgba(148, 163, 184, 0.1)'
              },
              ticks: {
                color: '#94A3B8'
              }
            },
            y: {
              grid: {
                color: 'rgba(148, 163, 184, 0.1)'
              },
              ticks: {
                color: '#94A3B8',
                callback: function(value) {
                  return '$' + value;
                }
              }
            }
          },
          elements: {
            point: {
              radius: 4,
              hoverRadius: 6
            }
          }
        }
      });

      return () => {
        chart.destroy();
      };
    });
  }, []);

  return (
    <Card className="bg-dark-800 rounded-xl border-dark-700">
      <CardHeader className="pb-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Profitability Trends</h3>
          <div className="flex items-center space-x-2">
            <Button 
              size="sm" 
              className="px-3 py-1 text-xs bg-blue-500/10 text-blue-400 border border-blue-500/20 hover:bg-blue-500/20"
            >
              7D
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="px-3 py-1 text-xs text-slate-400 hover:text-white"
            >
              30D
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="px-3 py-1 text-xs text-slate-400 hover:text-white"
            >
              90D
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <canvas ref={canvasRef}></canvas>
        </div>
      </CardContent>
    </Card>
  );
}
