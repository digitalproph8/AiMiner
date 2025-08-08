import { 
  type Cryptocurrency, type InsertCryptocurrency,
  type MiningRig, type InsertMiningRig,
  type MiningMetrics, type InsertMiningMetrics,
  type AiPrediction, type InsertAiPrediction
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Cryptocurrency operations
  getCryptocurrencies(): Promise<Cryptocurrency[]>;
  getCryptocurrency(symbol: string): Promise<Cryptocurrency | undefined>;
  createCryptocurrency(crypto: InsertCryptocurrency): Promise<Cryptocurrency>;
  updateCryptocurrency(symbol: string, crypto: Partial<InsertCryptocurrency>): Promise<Cryptocurrency | undefined>;

  // Mining rig operations
  getMiningRigs(): Promise<MiningRig[]>;
  getMiningRig(id: string): Promise<MiningRig | undefined>;
  createMiningRig(rig: InsertMiningRig): Promise<MiningRig>;
  updateMiningRig(id: string, rig: Partial<InsertMiningRig>): Promise<MiningRig | undefined>;
  deleteMiningRig(id: string): Promise<boolean>;

  // Mining metrics operations
  getMiningMetrics(rigId?: string): Promise<MiningMetrics[]>;
  createMiningMetrics(metrics: InsertMiningMetrics): Promise<MiningMetrics>;

  // AI predictions operations
  getAiPredictions(cryptocurrency?: string): Promise<AiPrediction[]>;
  createAiPrediction(prediction: InsertAiPrediction): Promise<AiPrediction>;
}

export class MemStorage implements IStorage {
  private cryptocurrencies: Map<string, Cryptocurrency>;
  private miningRigs: Map<string, MiningRig>;
  private miningMetrics: MiningMetrics[];
  private aiPredictions: AiPrediction[];

  constructor() {
    this.cryptocurrencies = new Map();
    this.miningRigs = new Map();
    this.miningMetrics = [];
    this.aiPredictions = [];
    
    // Initialize with some default data
    this.initializeDefaultData();
  }

  private initializeDefaultData() {
    // Initialize cryptocurrencies
    const defaultCryptos: Cryptocurrency[] = [
      {
        id: randomUUID(),
        symbol: "BTC",
        name: "Bitcoin",
        currentPrice: "43247.00",
        priceChange24h: "2.34",
        marketCap: "845000000000.00",
        lastUpdated: new Date(),
      },
      {
        id: randomUUID(),
        symbol: "ETH",
        name: "Ethereum",
        currentPrice: "2587.00",
        priceChange24h: "-1.23",
        marketCap: "310000000000.00",
        lastUpdated: new Date(),
      },
      {
        id: randomUUID(),
        symbol: "LTC",
        name: "Litecoin",
        currentPrice: "72.45",
        priceChange24h: "0.89",
        marketCap: "5400000000.00",
        lastUpdated: new Date(),
      },
      {
        id: randomUUID(),
        symbol: "DOGE",
        name: "Dogecoin",
        currentPrice: "0.087",
        priceChange24h: "5.67",
        marketCap: "12500000000.00",
        lastUpdated: new Date(),
      },
    ];

    defaultCryptos.forEach(crypto => {
      this.cryptocurrencies.set(crypto.symbol, crypto);
    });

    // Initialize mining rigs
    const defaultRigs: MiningRig[] = [
      {
        id: randomUUID(),
        name: "Mining Rig #1",
        model: "Antminer S19 Pro",
        hashRate: "110.00",
        powerConsumption: 3250,
        temperature: "68.00",
        isOnline: true,
        dailyProfit: "42.35",
        cryptocurrency: "BTC",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "Mining Rig #2",
        model: "RTX 4090 GPU Rig",
        hashRate: "125.00",
        powerConsumption: 450,
        temperature: "76.00",
        isOnline: true,
        dailyProfit: "38.92",
        cryptocurrency: "ETH",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "Mining Rig #3",
        model: "Antminer L7",
        hashRate: "9500.00",
        powerConsumption: 3425,
        temperature: null,
        isOnline: false,
        dailyProfit: "0.00",
        cryptocurrency: "LTC",
        createdAt: new Date(),
      },
    ];

    defaultRigs.forEach(rig => {
      this.miningRigs.set(rig.id, rig);
    });
  }

  async getCryptocurrencies(): Promise<Cryptocurrency[]> {
    return Array.from(this.cryptocurrencies.values());
  }

  async getCryptocurrency(symbol: string): Promise<Cryptocurrency | undefined> {
    return this.cryptocurrencies.get(symbol);
  }

  async createCryptocurrency(crypto: InsertCryptocurrency): Promise<Cryptocurrency> {
    const id = randomUUID();
    const cryptocurrency: Cryptocurrency = { 
      ...crypto, 
      id, 
      marketCap: crypto.marketCap || null,
      lastUpdated: new Date() 
    };
    this.cryptocurrencies.set(crypto.symbol, cryptocurrency);
    return cryptocurrency;
  }

  async updateCryptocurrency(symbol: string, crypto: Partial<InsertCryptocurrency>): Promise<Cryptocurrency | undefined> {
    const existing = this.cryptocurrencies.get(symbol);
    if (!existing) return undefined;
    
    const updated: Cryptocurrency = { 
      ...existing, 
      ...crypto, 
      lastUpdated: new Date() 
    };
    this.cryptocurrencies.set(symbol, updated);
    return updated;
  }

  async getMiningRigs(): Promise<MiningRig[]> {
    return Array.from(this.miningRigs.values());
  }

  async getMiningRig(id: string): Promise<MiningRig | undefined> {
    return this.miningRigs.get(id);
  }

  async createMiningRig(rig: InsertMiningRig): Promise<MiningRig> {
    const id = randomUUID();
    const miningRig: MiningRig = { 
      ...rig, 
      id, 
      temperature: rig.temperature || null,
      isOnline: rig.isOnline ?? true,
      dailyProfit: rig.dailyProfit || null,
      createdAt: new Date() 
    };
    this.miningRigs.set(id, miningRig);
    return miningRig;
  }

  async updateMiningRig(id: string, rig: Partial<InsertMiningRig>): Promise<MiningRig | undefined> {
    const existing = this.miningRigs.get(id);
    if (!existing) return undefined;
    
    const updated: MiningRig = { ...existing, ...rig };
    this.miningRigs.set(id, updated);
    return updated;
  }

  async deleteMiningRig(id: string): Promise<boolean> {
    return this.miningRigs.delete(id);
  }

  async getMiningMetrics(rigId?: string): Promise<MiningMetrics[]> {
    if (rigId) {
      return this.miningMetrics.filter(metric => metric.rigId === rigId);
    }
    return this.miningMetrics;
  }

  async createMiningMetrics(metrics: InsertMiningMetrics): Promise<MiningMetrics> {
    const id = randomUUID();
    const miningMetric: MiningMetrics = { 
      ...metrics, 
      id, 
      rigId: metrics.rigId || null,
      timestamp: new Date() 
    };
    this.miningMetrics.push(miningMetric);
    return miningMetric;
  }

  async getAiPredictions(cryptocurrency?: string): Promise<AiPrediction[]> {
    if (cryptocurrency) {
      return this.aiPredictions.filter(prediction => prediction.cryptocurrency === cryptocurrency);
    }
    return this.aiPredictions;
  }

  async createAiPrediction(prediction: InsertAiPrediction): Promise<AiPrediction> {
    const id = randomUUID();
    const aiPrediction: AiPrediction = { 
      ...prediction, 
      id, 
      createdAt: new Date() 
    };
    this.aiPredictions.push(aiPrediction);
    return aiPrediction;
  }
}

export const storage = new MemStorage();
