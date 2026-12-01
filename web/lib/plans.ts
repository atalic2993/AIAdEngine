export type PlanId = "scale" | "dominate" | "dealer-growth";

export type Plan = {
  id: PlanId;
  name: string;
  price: number;
  priceLabel: string;
  /** What the price is per, shown next to it. */
  priceUnit: string;
  tagline: string;
  positioning: string;
  cta: string;
  features: string[];
  featured: boolean;
  badge?: string;
  /** A one-line promise shown above the positioning, on plans that have one. */
  headline?: string;
  itemName: string;
  itemDescription: string;
};

export const PLANS: Record<PlanId, Plan> = {
  scale: {
    id: "scale",
    name: "Scale",
    price: 599,
    priceLabel: "R599",
    priceUnit: "per month",
    tagline: "Self-service",
    positioning:
      "For hands-on business owners who want to create, manage and track their own advertising from one place.",
    cta: "Start Scale — R599/mo",
    features: [
      "AI Ad Launcher",
      "Facebook Ads",
      "Instagram Ads",
      "Google Ads",
      "TikTok Ads",
      "CRM",
      "Pipeline tracking",
      "Lead management",
      "Campaign dashboard and reporting",
    ],
    featured: false,
    itemName: "AI Ad Engine Scale plan",
    itemDescription: "AI Ad Engine Scale plan. Monthly subscription. Advertising spend not included.",
  },
  dominate: {
    id: "dominate",
    name: "Dominate",
    price: 1599,
    priceLabel: "R1,599",
    priceUnit: "per month",
    tagline: "Done-with-you",
    positioning:
      "For businesses that want the full platform plus hands-on help to plan, build and launch their campaigns.",
    cta: "Start Dominate — R1,599/mo",
    features: [
      "Everything in Scale",
      "Done-with-you campaign setup",
      "Help building campaigns",
      "Help launching campaigns",
      "Priority onboarding",
      "Priority support",
      "Campaign strategy assistance",
      "Additional marketing guidance",
    ],
    featured: true,
    badge: "Hands-on help",
    itemName: "AI Ad Engine Dominate plan",
    itemDescription:
      "AI Ad Engine Dominate plan. Monthly subscription. Advertising spend not included.",
  },
  /*
   * Client-supplied offer, 2026-12-01. The name, headline, positioning, price,
   * feature list and button text are the client's own words: keep them as
   * written. A fully managed plan for one vertical, so it is shown on its own
   * premium card under the two platform plans rather than as a third column.
   */
  "dealer-growth": {
    id: "dealer-growth",
    name: "Dealer Growth",
    price: 3999,
    priceLabel: "R3,999",
    priceUnit: "per month, per dealership",
    tagline: "Done-for-you | Automotive",
    headline:
      "More eyes on your stock. More buyer enquiries. More opportunities to sell vehicles.",
    positioning:
      "A complete, done-for-you automotive advertising solution designed specifically for dealerships looking to attract more buyers, move inventory faster and grow their sales.",
    cta: "Start Dealer Growth — R3,999/mo",
    features: [
      "Everything in Dominate",
      "4 premium cinematic vehicle commercials per month (30 seconds each)",
      "AI-powered static vehicle advertising creatives",
      "High-converting advertising copy, hooks and headlines",
      "Fully managed Facebook and Instagram advertising campaigns",
      "Individual vehicle promotions",
      "Direct-to-WhatsApp buyer enquiries",
      "AI-powered campaign optimisation",
      "Buyer retargeting campaigns",
      "Built-in CRM and sales pipeline management",
      "Monthly performance reporting",
      "Dedicated advertising support",
      "R0 setup fee",
      "30-day subscription money-back guarantee",
    ],
    featured: false,
    badge: "Fully managed",
    itemName: "AI Ad Engine Dealer Growth plan",
    itemDescription:
      "AI Ad Engine Dealer Growth plan. Monthly subscription per dealership. Advertising spend not included.",
  },
};

/**
 * Dealer Growth's inclusions sorted for its pricing card: the base plan on top,
 * two even groups side by side, and the two money terms at the foot. Every line
 * is one of the client's bullets, unchanged; the check below stops the build if
 * a bullet is added, dropped or reworded in one place and not the other.
 */
export const DEALER_FEATURE_LAYOUT = {
  base: "Everything in Dominate",
  groups: [
    {
      title: "Creative & campaigns",
      items: [
        "4 premium cinematic vehicle commercials per month (30 seconds each)",
        "AI-powered static vehicle advertising creatives",
        "High-converting advertising copy, hooks and headlines",
        "Fully managed Facebook and Instagram advertising campaigns",
        "Individual vehicle promotions",
      ],
    },
    {
      title: "Buyers & performance",
      items: [
        "Direct-to-WhatsApp buyer enquiries",
        "Buyer retargeting campaigns",
        "AI-powered campaign optimisation",
        "Built-in CRM and sales pipeline management",
        "Monthly performance reporting",
        "Dedicated advertising support",
      ],
    },
  ],
  terms: ["R0 setup fee", "30-day subscription money-back guarantee"],
};

{
  const laidOut = [
    DEALER_FEATURE_LAYOUT.base,
    ...DEALER_FEATURE_LAYOUT.groups.flatMap((group) => group.items),
    ...DEALER_FEATURE_LAYOUT.terms,
  ];
  const listed = PLANS["dealer-growth"].features;
  if (laidOut.length !== listed.length || !listed.every((line) => laidOut.includes(line))) {
    throw new Error("DEALER_FEATURE_LAYOUT is out of step with the Dealer Growth feature list.");
  }
}

/** Every plan on sale, for structured data and anything that must list them all. */
export const PLAN_LIST: Plan[] = [PLANS.scale, PLANS.dominate, PLANS["dealer-growth"]];

/**
 * The two general platform plans. Pages about one ad channel or about agencies
 * compare these side by side; Dealer Growth is automotive-only and Meta-only,
 * so it is pointed to separately rather than squeezed into that pair.
 */
export const CORE_PLANS: Plan[] = [PLANS.scale, PLANS.dominate];

export function isPlanId(value: string): value is PlanId {
  return value === "scale" || value === "dominate" || value === "dealer-growth";
}

export const SPEND_DISCLOSURE =
  "Advertising spend is separate. Your AI Ad Engine subscription does not include the actual advertising budget paid to Meta, Google or TikTok.";

export const RESULTS_DISCLAIMER =
  "Individual results vary. Past performance and customer case studies do not guarantee future results.";

/**
 * Dealer Growth's money-back promise, worded once so the pricing card, FAQ and
 * legal pages cannot drift apart. The full conditions live in the Refund &
 * Cancellation Policy.
 */
export const DEALER_GUARANTEE =
  "Cancel within 30 days of your first Dealer Growth payment and we refund that first month's subscription fee. Advertising spend is not refundable.";
