# Blockchain Gaming Platform

A complete blockchain-based gaming platform with smart contracts, backend API, frontend interface, and leaderboard system.

## Project Structure

- **contracts/** - Solidity smart contracts (ERC-20 token, token store, and game management)
- **api/** - Express.js backend API for interacting with smart contracts
- **web/** - Simple HTML/JS frontend interface
- **tools/** - Leaderboard system for tracking player statistics

## Prerequisites

- Node.js (v14+) and npm
- Hardhat for contract deployment
- MetaMask wallet extension
- (Optional) Local Ethereum node or testnet access

## Setup & Installation

### 1. Smart Contracts Setup

```bash
cd contracts

# Install dependencies
npm install

# Create .env file from example
cp .env.example .env
# Edit .env and add your private key and RPC URL

# Compile contracts
npm run compile

# Deploy contracts (local network)
npm run deploy:local
# Or deploy to Sepolia testnet
# npm run deploy:sepolia
```

After deployment, note the contract addresses printed in the terminal. You'll need these for the next steps.

### 2. Backend API Setup

```bash
cd api

# Install dependencies
npm install

# Create .env file from example
cp .env.example .env
# Edit .env and add your private key and contract addresses

# Start the API server
npm run dev
```

The API will be available at http://localhost:3000.

### 3. Leaderboard Setup

```bash
cd tools

# Install dependencies
npm install

# Create .env file from example
cp .env.example .env
# Edit .env and add contract addresses

# Start the leaderboard server
npm start
```

The leaderboard API will be available at http://localhost:3001.

### 4. Frontend Setup

```bash
cd web

# Update deployed-contracts.json with your contract addresses
```

Open `index.html` in a browser or serve it with a simple HTTP server:

```bash
# Using Python
python -m http.server 8000

# Or using Node.js
npx serve
```

The frontend will be available at http://localhost:8000 or http://localhost:3000 (with serve).

## Demo Mode

This project supports a "demo mode" which allows you to interact with the frontend interface without requiring actual smart contract deployments or blockchain transactions. This is useful for:

- Demonstrating the UI flow without using real funds
- Testing the application interface before deployment
- Development and UI enhancements

### Using Demo Mode

Demo mode is activated automatically when:
- The contract addresses in `web/deployed-contracts.json` are placeholder addresses (starting with `0x00000000`)
- The application will show "Demo mode" messages in the event log
- All transactions will be simulated without actually touching the blockchain

Example placeholder addresses:
```json
{
  "USDT": "0x0000000000000000000000000000000000000001",
  "GAME_TOKEN": "0x0000000000000000000000000000000000000002",
  "TOKEN_STORE": "0x0000000000000000000000000000000000000003",
  "PLAY_GAME": "0x0000000000000000000000000000000000000004"
}
```

### Disabling Demo Mode

To use real contracts:
1. Deploy your contracts
2. Update `web/deployed-contracts.json` with the actual contract addresses
3. The application will automatically use the real contracts when valid addresses are provided

### Features in Demo Mode

- Balance checking shows demo balances
- Token purchases are simulated with artificial delays
- Match creation generates fake match IDs
- Staking and result submission are simulated
- All operations provide appropriate UI feedback without blockchain interaction

## Smart Contract Details

### GameToken (ERC-20)
- 18 decimals
- Minting controlled by TokenStore
- Standard ERC-20 functionality

### TokenStore (USDT → GT on-ramp)
- Converts USDT (6 decimals) to GT (18 decimals)
- Configurable conversion rate
- Owner can withdraw accumulated USDT

### PlayGame (escrow + payout)
- Match creation, staking, and result submission
- Timeout-based refund mechanism
- Non-reentrant and idempotent operations

## API Endpoints

- `GET /purchase?amount=USDT` - Buy GT with USDT
- `POST /match/start` - Create a new match
- `POST /match/result` - Submit match result
- `GET /match/:matchId` - Get match details

## Leaderboard Endpoints

- `GET /leaderboard` - View top 10 players by GT won
- `GET /player/:address` - View stats for a specific player
- `GET /matches` - View recent matches

## License

MIT
