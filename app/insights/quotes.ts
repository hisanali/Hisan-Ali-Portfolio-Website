export const quoteCurrencies = { OMR: 3, AED: 2, SAR: 2, BHD: 3, KWD: 3, QAR: 2, USD: 2, EUR: 2, GBP: 2, INR: 2 } as const;

export function validQuoteAmount(amount: unknown, currency: unknown) {
  if (typeof currency !== 'string' || !Object.hasOwn(quoteCurrencies, currency) || typeof amount !== 'string') return false;
  const decimalPlaces = quoteCurrencies[currency as keyof typeof quoteCurrencies];
  return /^\d{1,9}(?:\.\d{1,3})?$/.test(amount) && Number(amount) > 0 && (amount.split('.')[1]?.length || 0) <= decimalPlaces;
}
