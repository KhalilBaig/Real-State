const img = (id, w = 1200) =>
  `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;

export const testimonials = [
  {
    id: "t1",
    quote:
      "Eleanor understood the vineyard's operating economics as well as our own team did. That fluency is the entire reason we listed with Sterling & Rowe instead of a generalist brokerage.",
    name: "Robert & Ines Calloway",
    context: "Sellers, Domaine Noir — St. Helena, CA",
  },
  {
    id: "t2",
    quote:
      "We viewed eleven penthouses over four months. Marcus was the only broker who told us, honestly, which two weren't worth our time.",
    name: "David Chen",
    context: "Buyer, Harbor Crown Penthouse — Miami, FL",
  },
  {
    id: "t3",
    quote:
      "The closing was fully remote — we were in Singapore the entire time. Julian ran it like a project manager, not a salesperson.",
    name: "Amara Osei",
    context: "Buyer, Manhattan prewar residence",
  },
  {
    id: "t4",
    quote:
      "Priya flagged a siting issue with the lot before we made an offer that would have cost us a season of construction. That single call paid for itself many times over.",
    name: "The Whitfield Family",
    context: "Buyers, Scottsdale, AZ",
  },
];

export const insights = [
  {
    id: "i1",
    slug: "coastal-inventory-2026",
    title: "Why coastal trophy inventory keeps tightening",
    excerpt:
      "A look at the supply constraints reshaping waterfront markets from Malibu to the Hamptons, and what it means for buyers waiting on the sidelines.",
    category: "Market Analysis",
    readTime: "6 min read",
    date: "Jul 14, 2026",
    author: "Julian Ashworth",
    image: img("photo-1600585154340-be6161a56a0c"),
    body: [
      "Coastal trophy inventory has fallen in nine of the last eleven quarters, and the reasons have very little to do with buyer demand. Coastal setback rules, updated flood mapping, and a slower permitting environment have made new waterfront construction meaningfully harder to bring to market than it was five years ago.",
      "The practical effect for buyers is that the properties reaching the open market are increasingly the ones sellers are least attached to. The estates our partners consider truly exceptional rarely make it that far — they change hands through direct introductions, often before a listing agreement is even signed.",
      "We don't expect this to reverse soon. Municipalities from Malibu to the East End have shown little appetite for loosening coastal development rules, and construction costs for anything built to withstand current storm codes remain elevated. For buyers who are serious about a specific stretch of coastline, the practical advice is unchanged: build the relationship with a broker who already has access to that inventory, months or years before you intend to close.",
      "None of this is a call to overpay out of urgency. It is a case for positioning — for being the buyer a seller's broker calls first, rather than the buyer competing for whatever happens to be publicly listed when you start looking.",
    ],
  },
  {
    id: "i2",
    slug: "vineyard-estates-diligence",
    title: "The diligence checklist for vineyard estates",
    excerpt:
      "Water rights, AVA designation, and crush-facility permits: the questions generalist brokers rarely think to ask before a vineyard closes.",
    category: "Buyer's Guide",
    readTime: "8 min read",
    date: "Jun 29, 2026",
    author: "Eleanor Voss",
    image: img("photo-1568605114967-8130f3a36994"),
    body: [
      "A vineyard estate is two acquisitions wrapped in one transaction: a residence, and a working agricultural operation with its own permits, water rights, and production economics. Buyers who treat it purely as a large house tend to discover the difference during their first harvest.",
      "Water rights are the first and most consequential item. In most California AVAs, appropriative and riparian rights are tied to the land but administered separately from the deed, and the paperwork can be decades old and inconsistently recorded. We require a standalone water-rights review on every vineyard transaction, independent of the standard title search.",
      "AVA designation affects far more than the label on the bottle — it can influence everything from replanting rights to eligibility for certain agricultural tax treatments. Buyers should confirm current designation and any pending boundary petitions before assuming a property's marketing name will still apply after close.",
      "Finally, any existing crush facility, tasting room, or event permit needs to be checked against current county code, not just the seller's representations. Permitted uses are sometimes grandfathered under rules that no longer apply to new owners, which can materially change what you're able to do with the property on day one.",
    ],
  },
  {
    id: "i3",
    slug: "new-development-vs-resale",
    title: "New development vs. resale in 2026's penthouse market",
    excerpt:
      "Pre-construction pricing looks attractive until you account for carrying costs and finish-out risk. Here's how our brokers underwrite the decision.",
    category: "Market Analysis",
    readTime: "5 min read",
    date: "Jun 2, 2026",
    author: "Marcus Delgado",
    image: img("photo-1613977257363-707ba9348227"),
    body: [
      "Pre-construction pricing on new penthouses is almost always quoted at a discount to comparable resale product. On paper, that makes new development look like the obvious choice. In practice, the comparison rarely accounts for two to three years of carrying costs, deposit exposure, and the finish-out decisions that can add seven figures before a unit is livable.",
      "Resale penthouses in established buildings come with a track record: known HOA reserves, known assessment history, and — critically — known light, noise, and view conditions rather than a rendering. That certainty has a price, but for many of our buyers it's a price worth paying.",
      "Where new development genuinely wins is customization and, in select buildings, amenity packages that no existing property can match. We advise clients to underwrite both paths against their actual time horizon: buyers planning to hold for a decade or more can usually absorb development risk that a five-year buyer should not.",
    ],
  },
];

export const getInsightBySlug = (slug) => insights.find((i) => i.slug === slug);

export const marketStats = [
  { label: "Median days on market", value: 41, suffix: " days" },
  { label: "List-to-sale price ratio", value: 98.6, suffix: "%" },
  { label: "Avg. price / sq ft, coastal", value: 2140, prefix: "$" },
];

export const priceHistoryData = [
  { year: "2019", medianPrice: 6.1 },
  { year: "2020", medianPrice: 6.8 },
  { year: "2021", medianPrice: 8.4 },
  { year: "2022", medianPrice: 9.7 },
  { year: "2023", medianPrice: 9.2 },
  { year: "2024", medianPrice: 10.1 },
  { year: "2025", medianPrice: 11.6 },
  { year: "2026", medianPrice: 12.4 },
];

export const inventoryByType = [
  { name: "Waterfront Estate", value: 32 },
  { name: "Modern Estate", value: 24 },
  { name: "Penthouse", value: 18 },
  { name: "Mountain Estate", value: 14 },
  { name: "Vineyard Estate", value: 8 },
  { name: "Prewar Residence", value: 4 },
];

export const daysOnMarketByCity = [
  { city: "Malibu", days: 52 },
  { city: "Miami", days: 33 },
  { city: "Aspen", days: 47 },
  { city: "Manhattan", days: 61 },
  { city: "Scottsdale", days: 29 },
  { city: "Napa", days: 58 },
];
