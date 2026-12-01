import { ButtonLink, Check, Container, Section } from "@/components/ui";
import {
  CORE_PLANS,
  DEALER_FEATURE_LAYOUT,
  PLANS,
  SPEND_DISCLOSURE,
  type Plan,
} from "@/lib/plans";

/**
 * Both platform cards are subgrids of the same five rows, so the plan name, the
 * price, the feature list and the button line up across the two cards no
 * matter how much text each plan carries.
 */
const CARD_ROWS = "md:row-span-5 md:grid md:grid-rows-subgrid md:gap-0";

/** The featured card sits on a lighter blue, so its small text needs a lighter grey to stay readable. */
const fine = (featured: boolean) => (featured ? "text-muted" : "text-muted-2");
const fineLabel = (featured: boolean) =>
  featured ? "eyebrow text-muted!" : "eyebrow";

export function Pricing() {
  return (
    <Section
      id="pricing"
      className="flex min-h-[calc(100svh-65px)] items-center border-b border-line bg-navy-2/55 py-8!"
    >
      <Container>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div>
            <p className="eyebrow">Pricing</p>
            <h2 className="display mt-3 text-[clamp(1.7rem,3.6vw,2.5rem)] uppercase">
              Choose how much help you want.
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-muted lg:max-w-md lg:text-right">
            Scale gives you the platform to run your own campaigns. Dominate
            adds hands-on help. Dealer Growth is fully managed advertising for
            car dealerships. All plans are priced in Rands, month-to-month.
          </p>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 md:grid-rows-[auto_auto_auto_1fr_auto] lg:gap-5">
          {CORE_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative flex flex-col rounded-card border p-5 ${CARD_ROWS} ${
                plan.featured
                  ? "border-brand/50 bg-brand-soft shadow-[0_40px_90px_-55px_rgba(11,132,246,1)]"
                  : "border-line bg-navy-2/70"
              }`}
            >
              {/* Row 1 — plan name and tagline. The badge is taken out of the flow so it
                  cannot wrap the row onto a second line on narrow cards. */}
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 pr-28">
                <h3 className="display text-xl uppercase tracking-[0.04em]">
                  {plan.name}
                </h3>
                <p className={`eyebrow ${plan.featured ? "text-muted!" : ""}`}>
                  {plan.tagline}
                </p>
              </div>
              {plan.badge ? (
                <span className="absolute right-5 top-5 rounded-full bg-brand px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-navy">
                  {plan.badge}
                </span>
              ) : null}

              {/* Row 2 — who the plan is for. */}
              <p className="mt-3 text-[14px] leading-relaxed text-muted">
                {plan.positioning}
              </p>

              {/* Row 3 — price. */}
              <div className="mt-4">
                <p className="flex flex-wrap items-baseline gap-x-2">
                  <span
                    className={`display tnum text-[2.25rem] leading-none ${
                      plan.featured ? "text-brand-2" : ""
                    }`}
                  >
                    {plan.priceLabel}
                  </span>
                  <span className="text-sm whitespace-nowrap text-muted">
                    {plan.priceUnit}
                  </span>
                </p>
                <p className={`mt-1 text-[11px] ${fine(plan.featured)}`}>
                  No lock-in. Cancel anytime.
                </p>
              </div>

              {/* Row 4 — what you get. Grows so the button below stays level. */}
              <div className="mt-4 border-t border-line pt-4">
                <p className={fineLabel(plan.featured)}>What you get</p>
                <ul className="mt-3 grid gap-1 lg:grid-cols-2 lg:gap-x-4">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-[13.5px] leading-snug"
                    >
                      <Check
                        className={`mt-0.5 size-3.5 ${
                          plan.featured ? "text-brand" : "text-brand/70"
                        }`}
                      />
                      <span
                        className={plan.featured ? "text-ink" : "text-muted"}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Row 5 — call to action, level across both cards. */}
              <div className="mt-5">
                <ButtonLink
                  href={`/checkout/${plan.id}`}
                  variant={plan.featured ? "primary" : "ghost"}
                  className="w-full"
                >
                  {plan.cta}
                </ButtonLink>
              </div>
            </div>
          ))}
        </div>

        <DealerGrowthCard plan={PLANS["dealer-growth"]} />

        <p className="mt-4 text-center text-xs leading-relaxed text-muted-2">
          {SPEND_DISCLOSURE}
        </p>
      </Container>
    </Section>
  );
}

/**
 * Dealer Growth: the fully managed automotive plan.
 *
 * Same card anatomy as the two platform plans (name, tagline, positioning,
 * price, "What you get", button) so it reads as part of one price list. What
 * sets it apart is the finish: a polished chrome frame and button taken from
 * the logo lettering, a deeper ground, and the full width of the grid, with the
 * offer on the left and the inclusions on the right from tablet width up.
 */
function DealerGrowthCard({ plan }: { plan: Plan }) {
  return (
    <div className="mt-4 rounded-card bg-[linear-gradient(135deg,rgba(242,245,250,0.75)_0%,rgba(158,188,232,0.22)_32%,rgba(63,196,238,0.45)_68%,rgba(242,245,250,0.7)_100%)] p-px shadow-[0_44px_100px_-60px_rgba(213,222,236,0.9)] lg:mt-5">
      <article
        aria-labelledby="plan-dealer-growth"
        className="relative overflow-hidden rounded-[17px] bg-[#0a111f] p-5 lg:p-7 xl:grid xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] xl:gap-10"
      >
        {/* Soft silver sheen in the top corner, the same light as the logo frame. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-16 size-72 rounded-full bg-[radial-gradient(closest-side,rgba(213,222,236,0.16),rgba(213,222,236,0))]"
        />

        <div className="relative flex flex-col">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <h3
              id="plan-dealer-growth"
              className="display chrome-text text-[1.6rem] uppercase tracking-[0.04em]"
            >
              {plan.name}
            </h3>
            {plan.badge ? (
              <span className="rounded-full border border-chrome/40 bg-chrome/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-chrome">
                {plan.badge}
              </span>
            ) : null}
          </div>
          <p className="eyebrow mt-1.5 text-muted!">{plan.tagline}</p>

          {plan.headline ? (
            <p className="mt-4 text-[17px] leading-snug font-semibold text-ink text-balance">
              {plan.headline}
            </p>
          ) : null}
          <p className="mt-2.5 max-w-2xl text-[14px] leading-relaxed text-muted">
            {plan.positioning}
          </p>

          <div className="mt-5">
            <p className="flex flex-wrap items-baseline gap-x-2">
              <span className="display tnum chrome-text text-[2.6rem] leading-none">
                {plan.priceLabel}
              </span>
              <span className="text-sm text-muted">{plan.priceUnit}</span>
            </p>
            <p className="mt-1 text-[11px] text-muted">
              No lock-in. Cancel anytime.
            </p>
          </div>

          <div className="mt-5 sm:max-w-md xl:mt-auto xl:max-w-none xl:pt-6">
            <ButtonLink
              href={`/checkout/${plan.id}`}
              variant="chrome"
              className="w-full"
            >
              {plan.cta}
            </ButtonLink>
          </div>
        </div>

        {/* What you get, in three tiers: the plan it builds on, two even groups
            that stand as separate columns (so a long line in one never opens a
            gap in the other), and the money terms at the foot. */}
        <div className="relative mt-6 flex flex-col border-t border-line pt-5 xl:mt-0 xl:border-t-0 xl:border-l xl:pt-0 xl:pl-10">
          <p className="eyebrow text-muted!">What you get</p>

          <p className="mt-3 flex items-center gap-2.5 rounded-xl border border-chrome/25 bg-chrome/[0.06] px-3.5 py-2.5 text-[14px] font-semibold text-ink">
            <Check className="size-4 text-chrome" />
            {DEALER_FEATURE_LAYOUT.base}
          </p>

          <div className="mt-5 grid gap-5 sm:grid-cols-2 sm:gap-x-6">
            {DEALER_FEATURE_LAYOUT.groups.map((group) => (
              <div key={group.title}>
                <h4 className="flex items-center gap-3 font-mono text-[10.5px] tracking-[0.16em] text-chrome uppercase">
                  {group.title}
                  <span aria-hidden="true" className="h-px flex-1 bg-line" />
                </h4>
                <ul className="mt-3 grid gap-2.5">
                  {group.items.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-[13.5px] leading-snug text-ink"
                    >
                      <Check className="mt-0.5 size-3.5 text-chrome" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-auto pt-5">
            <ul className="flex flex-wrap gap-2 border-t border-line pt-4">
              {DEALER_FEATURE_LAYOUT.terms.map((term) => (
                <li
                  key={term}
                  className="flex items-center gap-1.5 rounded-full border border-brand-2/35 bg-brand-2/10 px-3 py-1.5 text-[12.5px] font-medium text-ink"
                >
                  <Check className="size-3.5 text-brand-2" />
                  {term}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </div>
  );
}
