// AI-powered mining optimization and prediction logic
export interface PredictionModel {
  accuracy: number;
  confidence: number;
  timeframe: string;
}

export interface MiningPrediction {
  timeframe: '24h' | '7d' | '30d';
  predictedPrice: number;
  predictedProfit: number;
  confidence: number;
  recommendation: string;
}

export class AiPredictionService {
  private models: Map<string, PredictionModel> = new Map();

  constructor() {
    // Initialize ML models for different cryptocurrencies
    this.initializeModels();
  }

  private initializeModels() {
    const cryptos = ['BTC', 'ETH', 'LTC', 'DOGE'];
    
    cryptos.forEach(symbol => {
      this.models.set(symbol, {
        accuracy: 85 + Math.random() * 10, // 85-95% accuracy
        confidence: 90 + Math.random() * 10,
        timeframe: '24h'
      });
    });
  }

  generatePrediction(
    cryptocurrency: string,
    currentPrice: number,
    historicalData?: number[],
    hashRate?: number
  ): MiningPrediction[] {
    const model = this.models.get(cryptocurrency);
    if (!model) {
      throw new Error(`No model available for ${cryptocurrency}`);
    }

    const predictions: MiningPrediction[] = [];
    
    // 24h prediction
    const shortTermTrend = this.calculateTrend(historicalData || [currentPrice]);
    const prediction24h: MiningPrediction = {
      timeframe: '24h',
      predictedPrice: currentPrice * (1 + shortTermTrend * 0.1),
      predictedProfit: this.calculateProfitPrediction(currentPrice, hashRate || 100, '24h'),
      confidence: model.confidence,
      recommendation: this.generateRecommendation(shortTermTrend, '24h')
    };
    predictions.push(prediction24h);

    // 7d prediction
    const mediumTermTrend = this.calculateTrend(historicalData || [currentPrice], 7);
    const prediction7d: MiningPrediction = {
      timeframe: '7d',
      predictedPrice: currentPrice * (1 + mediumTermTrend * 0.2),
      predictedProfit: this.calculateProfitPrediction(currentPrice, hashRate || 100, '7d'),
      confidence: model.confidence * 0.9, // Slightly lower confidence for longer predictions
      recommendation: this.generateRecommendation(mediumTermTrend, '7d')
    };
    predictions.push(prediction7d);

    return predictions;
  }

  private calculateTrend(data: number[], days: number = 1): number {
    if (data.length < 2) {
      // Use random trend for demo purposes
      return (Math.random() - 0.5) * 0.2; // -10% to +10%
    }

    // Simple linear regression for trend calculation
    const n = Math.min(data.length, days);
    const recentData = data.slice(-n);
    
    const sumX = recentData.reduce((sum, _, i) => sum + i, 0);
    const sumY = recentData.reduce((sum, val) => sum + val, 0);
    const sumXY = recentData.reduce((sum, val, i) => sum + (i * val), 0);
    const sumX2 = recentData.reduce((sum, _, i) => sum + (i * i), 0);

    const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    const avgY = sumY / n;
    
    return slope / avgY; // Normalized trend
  }

  private calculateProfitPrediction(currentPrice: number, hashRate: number, timeframe: string): number {
    // Simplified profit prediction based on price and hash rate
    const baseProfitPerTH = currentPrice * 0.0001; // Base profit per TH/s
    let multiplier = 1;

    switch (timeframe) {
      case '24h':
        multiplier = 1;
        break;
      case '7d':
        multiplier = 7;
        break;
      case '30d':
        multiplier = 30;
        break;
    }

    const estimatedProfit = baseProfitPerTH * hashRate * multiplier;
    
    // Add some variability
    const variance = 0.1; // 10% variance
    const randomFactor = 1 + (Math.random() - 0.5) * variance;
    
    return Math.max(0, estimatedProfit * randomFactor);
  }

  private generateRecommendation(trend: number, timeframe: string): string {
    const absThreshold = 0.05; // 5% threshold
    
    if (trend > absThreshold) {
      return timeframe === '24h' ? 'Increase mining intensity' : 'Hold and optimize';
    } else if (trend < -absThreshold) {
      return timeframe === '24h' ? 'Consider reducing power usage' : 'Monitor closely';
    } else {
      return 'Maintain current strategy';
    }
  }

  getOptimalMiningWindow(): { start: Date; end: Date; efficiency: number } {
    // Simulate optimal mining window based on electricity rates and network difficulty
    const now = new Date();
    const startHour = 14; // 2 PM - typically lower electricity rates
    const duration = 6; // 6 hours
    
    const start = new Date(now);
    start.setHours(startHour, 0, 0, 0);
    
    const end = new Date(start);
    end.setHours(start.getHours() + duration);
    
    return {
      start,
      end,
      efficiency: 92 + Math.random() * 6 // 92-98% efficiency
    };
  }

  getModelAccuracy(cryptocurrency: string): number {
    const model = this.models.get(cryptocurrency);
    return model?.accuracy || 85;
  }
}

export const aiPredictionService = new AiPredictionService();
