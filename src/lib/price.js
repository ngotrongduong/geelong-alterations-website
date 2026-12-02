// One price row from prices.json -> the text shown to customers.
export const priceText = (p) =>
  p.quote ? 'Free quote' : `${p.from ? 'from ' : ''}$${p.price}${p.unit ? ' ' + p.unit : ''}`;
