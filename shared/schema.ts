import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const cryptocurrencies = pgTable("cryptocurrencies", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  symbol: text("symbol").notNull().unique(),
  name: text("name").notNull(),
  currentPrice: decimal("current_price", { precision: 20, scale: 8 }).notNull(),
  priceChange24h: decimal("price_change_24h", { precision: 10, scale: 2 }).notNull(),
  marketCap: decimal("market_cap", { precision: 20, scale: 2 }),
  lastUpdated: timestamp("last_updated").notNull().default(sql`now()`),
});

export const miningRigs = pgTable("mining_rigs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  model: text("model").notNull(),
  hashRate: decimal("hash_rate", { precision: 15, scale: 2 }).notNull(),
  powerConsumption: integer("power_consumption").notNull(),
  temperature: decimal("temperature", { precision: 5, scale: 2 }),
  isOnline: boolean("is_online").notNull().default(true),
  dailyProfit: decimal("daily_profit", { precision: 10, scale: 2 }),
  cryptocurrency: text("cryptocurrency").notNull(),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const miningMetrics = pgTable("mining_metrics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  rigId: varchar("rig_id").references(() => miningRigs.id),
  hashRate: decimal("hash_rate", { precision: 15, scale: 2 }).notNull(),
  temperature: decimal("temperature", { precision: 5, scale: 2 }).notNull(),
  powerUsage: integer("power_usage").notNull(),
  profit: decimal("profit", { precision: 10, scale: 2 }).notNull(),
  timestamp: timestamp("timestamp").notNull().default(sql`now()`),
});

export const aiPredictions = pgTable("ai_predictions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  cryptocurrency: text("cryptocurrency").notNull(),
  timeframe: text("timeframe").notNull(), // "24h", "7d", "30d"
  predictedPrice: decimal("predicted_price", { precision: 20, scale: 8 }).notNull(),
  predictedProfit: decimal("predicted_profit", { precision: 10, scale: 2 }).notNull(),
  confidence: decimal("confidence", { precision: 5, scale: 2 }).notNull(),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const insertCryptocurrencySchema = createInsertSchema(cryptocurrencies).omit({
  id: true,
  lastUpdated: true,
});

export const insertMiningRigSchema = createInsertSchema(miningRigs).omit({
  id: true,
  createdAt: true,
});

export const insertMiningMetricsSchema = createInsertSchema(miningMetrics).omit({
  id: true,
  timestamp: true,
});

export const insertAiPredictionSchema = createInsertSchema(aiPredictions).omit({
  id: true,
  createdAt: true,
});

export type InsertCryptocurrency = z.infer<typeof insertCryptocurrencySchema>;
export type Cryptocurrency = typeof cryptocurrencies.$inferSelect;

export type InsertMiningRig = z.infer<typeof insertMiningRigSchema>;
export type MiningRig = typeof miningRigs.$inferSelect;

export type InsertMiningMetrics = z.infer<typeof insertMiningMetricsSchema>;
export type MiningMetrics = typeof miningMetrics.$inferSelect;

export type InsertAiPrediction = z.infer<typeof insertAiPredictionSchema>;
export type AiPrediction = typeof aiPredictions.$inferSelect;
