const PROVIDERS = {
  GH: [
    { id: 'mtn', name: 'MTN MoMo', logo: '🟡', color: '#FCD34D', hint: 'Enter your MTN number' },
    { id: 'vodafone', name: 'Vodafone Cash', logo: '🔴', color: '#EF4444', hint: 'Enter your Vodafone number' },
    { id: 'airteltigo', name: 'AirtelTigo Money', logo: '🔵', color: '#3B82F6', hint: 'Enter your AirtelTigo number' },
  ],
  TZ: [
    { id: 'mpesa', name: 'M-Pesa', logo: '🟢', color: '#22C55E', hint: 'Enter your Safaricom number' },
    { id: 'airtel', name: 'Airtel Money', logo: '🔴', color: '#EF4444', hint: 'Enter your Airtel number' },
    { id: 'tigo', name: 'Tigo Pesa', logo: '🔵', color: '#3B82F6', hint: 'Enter your Tigo number' },
  ],
}

const CITIES = {
  GH: ['Accra', 'Kumasi', 'Tamale', 'Cape Coast', 'Takoradi', 'Sekondi', 'Ho', 'Koforidua', 'Sunyani'],
  TZ: ['Dar es Salaam', 'Zanzibar', 'Arusha', 'Mwanza', 'Dodoma', 'Moshi', 'Tanga', 'Morogoro', 'Iringa'],
}

const CURRENCY_CONFIG = {
  GH: { code: 'GHS', symbol: 'GHS', locale: 'en-GH', separator: ',', decimals: 2 },
  TZ: { code: 'TZS', symbol: 'TZS', locale: 'sw-TZ', separator: ',', decimals: 0 },
}

export function getProviders(countryCode) {
  return PROVIDERS[countryCode] || PROVIDERS.GH
}

export function getCities(countryCode) {
  return CITIES[countryCode] || CITIES.GH
}

export function formatCurrency(amount, countryCode) {
  const config = CURRENCY_CONFIG[countryCode] || CURRENCY_CONFIG.GH
  const formatted = new Intl.NumberFormat('en', {
    minimumFractionDigits: config.decimals,
    maximumFractionDigits: config.decimals,
  }).format(amount)
  return `${config.symbol} ${formatted}`
}

export function getCurrencyCode(countryCode) {
  return CURRENCY_CONFIG[countryCode]?.code || 'GHS'
}
