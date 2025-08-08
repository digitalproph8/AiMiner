// Service for interacting with cryptocurrency APIs
export interface CryptoPriceData {
  symbol: string;
  name: string;
  currentPrice: string;
  priceChange24h: string;
  marketCap?: string;
}

export interface MiningCalculationParams {
  cryptocurrency: string;
  hashRate: number;
  powerConsumption: number;
  electricityCost: number;
}

export interface ProfitabilityResult {
  daily: number;
  weekly: number;
  monthly: number;
  electricityCost: number;
  revenue: number;
}

export class CryptoApiService {
  private baseUrl = '/api';

  async getCryptocurrencies(): Promise<CryptoPriceData[]> {
    const response = await fetch(`${this.baseUrl}/cryptocurrencies`);
    if (!response.ok) {
      throw new Error('Failed to fetch cryptocurrency data');
    }
    return response.json();
  }

  async calculateProfitability(params: MiningCalculationParams): Promise<ProfitabilityResult> {
    const response = await fetch(`${this.baseUrl}/calculate-profitability`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });

    if (!response.ok) {
      throw new Error('Failed to calculate profitability');
    }

    return response.json();
  }

  async getAiPredictions(cryptocurrency?: string) {
    const url = cryptocurrency 
      ? `${this.baseUrl}/ai-predictions?cryptocurrency=${cryptocurrency}`
      : `${this.baseUrl}/ai-predictions`;
    
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Failed to fetch AI predictions');
    }
    
    return response.json();
  }

  async getDashboardMetrics() {
    const response = await fetch(`${this.baseUrl}/dashboard-metrics`);
    if (!response.ok) {
      throw new Error('Failed to fetch dashboard metrics');
    }
    return response.json();
  }
}

export const cryptoApi = new CryptoApiService();
