# Overview

This is an AI-powered cryptocurrency mining dashboard application that provides real-time monitoring, profitability calculations, and predictive analytics for mining operations. The system combines live cryptocurrency market data with mining rig performance metrics to deliver comprehensive insights and AI-driven recommendations for optimizing mining profitability.

The application features a modern dark-themed interface with responsive design, real-time data updates, interactive charts, and AI-powered predictions to help miners make informed decisions about their operations.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management and caching
- **UI Framework**: Radix UI components with Tailwind CSS for styling
- **Component Library**: shadcn/ui components following the "new-york" style variant
- **Charts**: Chart.js for data visualization and profitability trends
- **Design System**: Custom dark theme with CSS variables for consistent theming

## Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API endpoints with proper error handling
- **Data Layer**: In-memory storage implementation with interface-based design for future database migration
- **Real-time Updates**: Polling-based approach for live data updates (30-60 second intervals)

## Data Storage Solutions
- **Current Implementation**: In-memory storage using Maps and Arrays for development/testing
- **Database Schema**: Drizzle ORM schema designed for PostgreSQL with proper relationships
- **Prepared for Migration**: Abstract storage interface allows seamless transition to PostgreSQL
- **Schema Design**: 
  - Cryptocurrencies table for market data
  - Mining rigs table for hardware tracking
  - Mining metrics table for performance history
  - AI predictions table for storing ML model outputs

## External Dependencies

### Cryptocurrency Data Integration
- **CoinGecko API**: Primary source for live cryptocurrency prices, market caps, and 24-hour price changes
- **Supported Cryptocurrencies**: Bitcoin (BTC), Ethereum (ETH), Litecoin (LTC), Dogecoin (DOGE)
- **Update Frequency**: Real-time price fetching with fallback to stored data on API failures
- **Data Points**: Current prices, 24h price changes, market capitalizations

### Development and Deployment Services
- **Replit Integration**: Custom Vite plugins for Replit development environment
- **Runtime Error Handling**: Replit-specific error overlay for development debugging
- **Development Banner**: Replit development mode indicators

### UI and Visualization Libraries
- **Radix UI**: Comprehensive set of unstyled, accessible components
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Chart.js**: Interactive charts for profitability trends and metrics visualization
- **Lucide React**: Icon library for consistent iconography

### Database and ORM
- **Drizzle ORM**: Type-safe ORM with PostgreSQL dialect configuration
- **Neon Database**: Serverless PostgreSQL database service (@neondatabase/serverless)
- **Migration System**: Drizzle Kit for database schema management

### AI and Prediction Engine
- **Custom Implementation**: Built-in AI prediction service for profitability forecasting
- **Prediction Models**: Multiple timeframe predictions (24h, 7d, 30d) with confidence scoring
- **Machine Learning Logic**: Simplified algorithms for trend analysis and profit optimization
- **Accuracy Tracking**: Model performance metrics with 85-95% accuracy simulation

### Form Handling and Validation
- **React Hook Form**: Form state management with @hookform/resolvers
- **Zod**: Runtime type validation and schema validation
- **Drizzle-Zod**: Integration between Drizzle schema and Zod validation