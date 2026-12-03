// Values the FAQ answers (t.home.faq) need, taken from the data files so they follow any price change.
export const faqData = (business, prices, t) => ({
  hem: Math.min(...prices.flatMap((g) => g.items).filter((p) => !p.quote && p.item.en.startsWith('Shorten pants')).map((p) => p.price)),
  phone: business.phone,
  rush: t.rush(business.rushSmall, business.rushLargePercent),
  address: `${business.street}, ${business.suburb}`,
});
