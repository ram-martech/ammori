import site from '../config/site.json'

export const formatPrice = (amount) =>
  `${site.currencySymbol}${Number(amount).toLocaleString('en-IN')}`
