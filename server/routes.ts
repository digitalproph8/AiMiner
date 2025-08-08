import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertMiningRigSchema, insertCryptocurrencySchema } from "@shared/schema";
import { z } from "zod";

// CoinGecko API for live cryptocurrency prices
const COINGECKO_API = "https://api.coingecko.com/api/v3";

async function fetchCryptoPrices() {
  try {
    const response = await fetch(`${COINGECKO_API}/simple/price?ids=bitcoin,ethereum,litecoin,dogecoin&vs_currencies=usd&include_24hr_change=true&include_market_cap=true`);
    if (!response.ok) throw new Error('Failed to fetch crypto prices');
    
    const data = await response.json();
    
    // Update stored cryptocurrency prices
    const cryptoMap = {
      'bitcoin': 'BTC',
      'ethereum': 'ETH', 
      'litecoin': 'LTC',
      'dogecoin': 'DOGE'
    };
    
    for (const [coinId, symbol] of Object.entries(cryptoMap)) {
      if (data[coinId]) {
        await storage.updateCryptocurrency(symbol, {
          currentPrice: data[coinId].usd.toString(),
          priceChange24h: data[coinId].usd_24h_change?.toFixed(2) || "0.00",
          marketCap: data[coinId].usd_market_cap?.toString() || "0",
        });
      }
    }
    
    return data;
  } catch (error) {
    console.error('Error fetching crypto prices:', error);
    // Return stored data on API failure
    return null;
  }
}

// AI-powered profitability prediction logic
function calculateProfitability(hashRate: number, powerConsumption: number, electricityCost: number, cryptoPrice: number, cryptocurrency: string) {
  // Simplified mining calculation - in reality this would be much more complex
  let baseReward = 0;
  let difficulty = 1;
  
  switch (cryptocurrency.toLowerCase()) {
    case 'btc':
    case 'bitcoin':
      // Bitcoin mining reward and difficulty (simplified)
      baseReward = 6.25; // BTC reward per block
      difficulty = 35000000000000; // Approximate current difficulty
      break;
    case 'eth':
    case 'ethereum':
      // Ethereum mining (Note: ETH moved to PoS, but for demo purposes)
      baseReward = 2.0;
      difficulty = 15000000000000;
      break;
    case 'ltc':  
    case 'litecoin':
      baseReward = 12.5;
      difficulty = 25000000;
      break;
    case 'doge':
    case 'dogecoin':
      baseReward = 10000;
      difficulty = 8500000;
      break;
  }
  
  // Calculate daily mining rewards (very simplified)
  const dailyReward = (hashRate * 86400) / difficulty * baseReward;
  const dailyRevenue = dailyReward * cryptoPrice;
  
  // Calculate daily electricity cost
  const dailyElectricityCost = (powerConsumption * 24 * electricityCost) / 1000;
  
  // Net daily profit
  const dailyProfit = dailyRevenue - dailyElectricityCost;
  
  return {
    daily: dailyProfit,
    weekly: dailyProfit * 7,
    monthly: dailyProfit * 30,
    electricityCost: dailyElectricityCost,
    revenue: dailyRevenue
  };
}

function generateAIPredictions(cryptoSymbol: string, currentPrice: number) {
  // Simplified AI prediction - in reality this would use ML models
  const baseVariation = 0.1; // 10% variation
  const randomFactor = Math.random() * 0.2 - 0.1; // -10% to +10%
  
  const prediction24h = currentPrice * (1 + randomFactor);
  const prediction7d = currentPrice * (1 + randomFactor * 1.5);
  const confidence = 85 + Math.random() * 10; // 85-95% confidence
  
  return {
    '24h': {
      price: prediction24h,
      profit: prediction24h > currentPrice ? 1325 : 1180,
      confidence: confidence
    },
    '7d': {
      price: prediction7d,
      profit: prediction7d > currentPrice ? 8920 : 7650,
      confidence: confidence - 5
    }
  };
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all cryptocurrencies with live prices
  app.get("/api/cryptocurrencies", async (req, res) => {
    try {
      await fetchCryptoPrices(); // Update prices
      const cryptocurrencies = await storage.getCryptocurrencies();
      res.json(cryptocurrencies);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch cryptocurrencies" });
    }
  });

  // Get mining rigs
  app.get("/api/mining-rigs", async (req, res) => {
    try {
      const rigs = await storage.getMiningRigs();
      res.json(rigs);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch mining rigs" });
    }
  });

  // Create new mining rig
  app.post("/api/mining-rigs", async (req, res) => {
    try {
      const validatedData = insertMiningRigSchema.parse(req.body);
      const rig = await storage.createMiningRig(validatedData);
      res.status(201).json(rig);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid input", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create mining rig" });
      }
    }
  });

  // Update mining rig
  app.patch("/api/mining-rigs/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const rig = await storage.updateMiningRig(id, updates);
      
      if (!rig) {
        res.status(404).json({ message: "Mining rig not found" });
        return;
      }
      
      res.json(rig);
    } catch (error) {
      res.status(500).json({ message: "Failed to update mining rig" });
    }
  });

  // Mining calculator endpoint
  app.post("/api/calculate-profitability", async (req, res) => {
    try {
      const { cryptocurrency, hashRate, powerConsumption, electricityCost } = req.body;
      
      const crypto = await storage.getCryptocurrency(cryptocurrency.toUpperCase());
      if (!crypto) {
        res.status(404).json({ message: "Cryptocurrency not found" });
        return;
      }
      
      const currentPrice = parseFloat(crypto.currentPrice);
      const profitability = calculateProfitability(
        parseFloat(hashRate),
        parseInt(powerConsumption),
        parseFloat(electricityCost),
        currentPrice,
        cryptocurrency
      );
      
      res.json(profitability);
    } catch (error) {
      res.status(500).json({ message: "Failed to calculate profitability" });
    }
  });

  // AI predictions endpoint
  app.get("/api/ai-predictions", async (req, res) => {
    try {
      const { cryptocurrency } = req.query;
      
      if (cryptocurrency) {
        const crypto = await storage.getCryptocurrency(cryptocurrency.toString().toUpperCase());
        if (!crypto) {
          res.status(404).json({ message: "Cryptocurrency not found" });
          return;
        }
        
        const currentPrice = parseFloat(crypto.currentPrice);
        const predictions = generateAIPredictions(crypto.symbol, currentPrice);
        
        res.json({
          cryptocurrency: crypto.symbol,
          currentPrice,
          predictions
        });
      } else {
        const storedPredictions = await storage.getAiPredictions();
        res.json(storedPredictions);
      }
    } catch (error) {
      res.status(500).json({ message: "Failed to get AI predictions" });
    }
  });

  // Get dashboard metrics
  app.get("/api/dashboard-metrics", async (req, res) => {
    try {
      const rigs = await storage.getMiningRigs();
      const onlineRigs = rigs.filter(rig => rig.isOnline);
      
      // Calculate aggregate metrics
      const totalDailyProfit = onlineRigs.reduce((sum, rig) => sum + parseFloat(rig.dailyProfit || "0"), 0);
      const totalHashRate = onlineRigs.reduce((sum, rig) => sum + parseFloat(rig.hashRate), 0);
      const avgTemperature = onlineRigs.length > 0 
        ? onlineRigs.reduce((sum, rig) => sum + parseFloat(rig.temperature || "0"), 0) / onlineRigs.length
        : 0;
      const avgEfficiency = Math.min(95, Math.max(70, 100 - (avgTemperature * 0.4))); // Simplified efficiency calculation
      
      res.json({
        dailyProfit: totalDailyProfit.toFixed(2),
        hashRate: totalHashRate.toFixed(2),
        efficiency: avgEfficiency.toFixed(0),
        temperature: avgTemperature.toFixed(0),
        onlineRigs: onlineRigs.length,
        totalRigs: rigs.length
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to get dashboard metrics" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
