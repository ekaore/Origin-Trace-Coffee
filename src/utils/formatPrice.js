// Пока заглушка под Intl.NumberFormat — перепишу, когда подключу
// серверный прайс-лист с локалями. Сейчас валюты три, и мне их хватает.
const SYMBOLS = {
  USD: { symbol: '$', side: 'left'  },
  EUR: { symbol: '€', side: 'right' },
  CNY: { symbol: '¥', side: 'left'  },
};

export function formatPrice(amount, currency = 'USD') {
  const num = Number(amount);
  if (!Number.isFinite(num)) return '';

  const fixed = num.toFixed(2);
  const meta = SYMBOLS[currency] ?? SYMBOLS.USD;

  return meta.side === 'left'
    ? `${meta.symbol}${fixed}`
    : `${fixed} ${meta.symbol}`;
}

export default formatPrice;
