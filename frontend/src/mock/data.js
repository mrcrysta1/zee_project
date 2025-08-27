// Mock data for Islamic Tools Platform

export const mockPrayerTimes = {
  "New York": {
    fajr: "05:45",
    sunrise: "07:12",
    dhuhr: "12:30",
    asr: "15:45",
    maghrib: "18:15",
    isha: "19:30"
  },
  "London": {
    fajr: "05:30",
    sunrise: "07:00",
    dhuhr: "12:15",
    asr: "15:30",
    maghrib: "18:00",
    isha: "19:15"
  },
  "Mecca": {
    fajr: "05:15",
    sunrise: "06:30",
    dhuhr: "12:45",
    asr: "16:00",
    maghrib: "18:30",
    isha: "20:00"
  },
  "Dubai": {
    fajr: "05:20",
    sunrise: "06:35",
    dhuhr: "12:40",
    asr: "15:55",
    maghrib: "18:25",
    isha: "19:45"
  }
};

export const mockQiblaDirection = {
  "New York": { direction: 58, distance: "11,006 km" },
  "London": { direction: 119, distance: "9,675 km" },
  "Dubai": { direction: 291, distance: "1,255 km" },
  "Jakarta": { direction: 295, distance: "7,630 km" }
};

export const mockCryptoData = [
  { symbol: "BTC", name: "Bitcoin", price: 45250.30, change: 2.45 },
  { symbol: "ETH", name: "Ethereum", price: 2890.75, change: -1.23 },
  { symbol: "BNB", name: "Binance Coin", price: 315.40, change: 3.67 },
  { symbol: "ADA", name: "Cardano", price: 1.45, change: 0.85 },
  { symbol: "SOL", name: "Solana", price: 98.75, change: 4.23 },
  { symbol: "DOT", name: "Polkadot", price: 23.80, change: -2.15 },
  { symbol: "MATIC", name: "Polygon", price: 0.89, change: 1.87 },
  { symbol: "AVAX", name: "Avalanche", price: 34.60, change: -0.95 },
  { symbol: "LINK", name: "Chainlink", price: 14.25, change: 2.10 },
  { symbol: "UNI", name: "Uniswap", price: 6.75, change: 1.45 },
  { symbol: "LTC", name: "Litecoin", price: 95.30, change: -1.85 },
  { symbol: "XRP", name: "Ripple", price: 0.52, change: 3.25 },
  { symbol: "ALGO", name: "Algorand", price: 0.31, change: 2.80 },
  { symbol: "VET", name: "VeChain", price: 0.023, change: 1.95 },
  { symbol: "ATOM", name: "Cosmos", price: 12.85, change: -0.65 }
];

export const mockWeatherData = {
  "Mecca": {
    temperature: 32,
    condition: "Sunny",
    humidity: 45,
    windSpeed: 12
  },
  "Medina": {
    temperature: 29,
    condition: "Clear",
    humidity: 40,
    windSpeed: 8
  },
  "Istanbul": {
    temperature: 18,
    condition: "Partly Cloudy",
    humidity: 65,
    windSpeed: 15
  },
  "Cairo": {
    temperature: 25,
    condition: "Sunny",
    humidity: 35,
    windSpeed: 10
  },
  "Dubai": {
    temperature: 35,
    condition: "Hot",
    humidity: 50,
    windSpeed: 20
  },
  "Jakarta": {
    temperature: 28,
    condition: "Humid",
    humidity: 85,
    windSpeed: 5
  }
};

export const mockCurrencyRates = {
  "USD": { rate: 1.0, symbol: "$" },
  "EUR": { rate: 0.85, symbol: "€" },
  "GBP": { rate: 0.73, symbol: "£" },
  "AED": { rate: 3.67, symbol: "د.إ" },
  "SAR": { rate: 3.75, symbol: "﷼" },
  "PKR": { rate: 280.50, symbol: "₨" },
  "INR": { rate: 82.75, symbol: "₹" },
  "TRY": { rate: 18.90, symbol: "₺" },
  "EGP": { rate: 30.85, symbol: "£E" },
  "IDR": { rate: 15750, symbol: "Rp" }
};

export const mockIslamicEvents = [
  {
    date: "2025-01-29",
    event: "Rajab Begins",
    description: "Start of the sacred month of Rajab"
  },
  {
    date: "2025-02-27",
    event: "Isra and Mi'raj",
    description: "Night Journey of Prophet Muhammad (PBUH)"
  },
  {
    date: "2025-02-28",
    event: "Sha'ban Begins",
    description: "Start of the month of Sha'ban"
  },
  {
    date: "2025-03-14",
    event: "Laylat al-Bara'ah",
    description: "Night of Forgiveness (15th Sha'ban)"
  },
  {
    date: "2025-03-30",
    event: "Ramadan Begins",
    description: "Start of the holy month of Ramadan"
  },
  {
    date: "2025-04-28",
    event: "Eid al-Fitr",
    description: "Festival of Breaking the Fast"
  }
];

export const mockIslamicQuotes = [
  "And Allah is the best of planners. - Quran 8:30",
  "So remember Me; I will remember you. - Quran 2:152",
  "And it is He who created the heavens and earth in truth. - Quran 6:73",
  "Allah does not burden a soul beyond that it can bear. - Quran 2:286",
  "And whoever relies upon Allah - then He is sufficient for him. - Quran 65:3",
  "And give good tidings to the patient. - Quran 2:155",
  "So verily, with hardship, there is relief. - Quran 94:5",
  "And Allah loves those who are constantly repentant. - Quran 2:222"
];