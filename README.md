# Wallet App

A React.js + TypeScript mobile wallet application with transaction management.

## Features

- **TransactionsList Screen**: Displays card balance, payment status, daily points, and latest transactions
- **Transaction Detail Screen**: Shows complete transaction information
- Mobile-first responsive design
- FontAwesome icons integration
- JSON-based test data

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

## Project Structure

- `src/components/` - React components
- `src/data/` - JSON test data
- `src/utils/` - Utility functions (points calculator, date formatter)
- `src/types/` - TypeScript type definitions

## Daily Points Calculation

Points are calculated based on the current day of the season:
- Day 1: 2 points
- Day 2: 3 points
- Day 3+: 100% of day before previous + 60% of previous day
- Points > 1000 are displayed in "K" format

