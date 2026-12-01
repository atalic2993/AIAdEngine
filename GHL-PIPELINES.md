# AI Ad Engine: GoHighLevel pipeline strategy

How the CRM is structured, why each stage exists, and what breaks it.

This covers **AI Ad Engine's own business**: your prospects and your subscribers. It does not cover the pipeline template you ship inside customer sub-accounts. That is a separate build.

Written 2026-08-26.

---

## The short version

Four pipelines, one per motion:

| Pipeline | Covers | Closes when |
| --- | --- | --- |
| 1. Sales | Unpaid prospects who booked a demo | They buy, or they say no |
| 2. Onboarding | Every new subscriber, both plans | Their first campaign is live |
| 3. Dominate delivery | R1,599 done-with-you build work | The build is handed over |
| 4. Retention and churn save | Every live customer | They leave |

A contact moves between them by automation, not by hand.

### Why not one big pipeline

The tempting build is a single board: lead, demo, paid, onboarded, live, renewed. It looks tidy and it destroys every number you would want.

"Conversion rate" then mixes a stranger who booked a demo with a customer in month eight. A sale stuck at follow-up looks identical to a setup stuck waiting on ad account access, though one needs a phone call and the other needs a screen share. Split the motions and each board answers exactly one question.

### Two rules that apply everywhere

**Opportunity value is the monthly amount.** R599 for Scale, R1,599 for Dominate. Not annual, not lifetime. Your pipeline total then reads as new monthly recurring revenue, which is the number that runs a subscription business. Annual values make the board look impressive and tell you nothing you can act on.

**Renewals never create or move a card.** Covered in full under Failure modes. This is the one that quietly ruins everything.

---

## Build this first

Nothing below works without these. Build them before you create a single pipeline.

### Tags

| Tag | Set when | Used for |
| --- | --- | --- |
| `customer-active` | First payment confirmed | The demo calendar branches on this. Build it first |
| `plan-scale` | First payment, Scale | Filtering and segmentation |
| `plan-dominate` | First payment, Dominate | Routing into Delivery |
| `onboarding-complete` | Onboarding closes Won | Stops onboarding chasers firing at live customers |

`customer-active` is removed when a customer churns. If it is not removed, a churned customer who books a demo later is treated as an existing subscriber and never enters Sales.

### Custom fields

| Field | Type | Filled by |
| --- | --- | --- |
| `plan` | Dropdown: Scale, Dominate | Webhook |
| `payment_reference` | Text | Webhook, from `payment_reference` |
| `mrr` | Number | Webhook, 599 or 1599 |
| `business_niche` | Text | Webhook |
| `business_address` | Text | Webhook |
| `website` | Text | Webhook |
| `ad_account_status` | Dropdown: Not started, Requested, Partial, Connected | Manual, during onboarding |
| `first_live_date` | Date | Set when Onboarding closes Won |
| `lost_reason` | Dropdown | Manual, on a lost sale |
| `churn_reason` | Dropdown | Manual, on a churn |

Your webhook already sends every field in the first group. See `web/lib/ghl.ts` for the exact payload shape and field names.

**Reason dropdowns matter more than they look.** Free-text reasons never get analysed because nobody can group them. Fixed options can be counted, and counting them is the entire point.

Suggested `lost_reason`: Too expensive, Wants an agency instead, No ad budget, Bad fit, Went quiet, Chose a competitor.

Suggested `churn_reason`: Card failed and never fixed, No results yet, Ad budget dried up, Business closed, Too hard to use, Went to an agency, Got what they needed.

---

## Pipeline 1: Sales

**Enters:** a booking on `/book-a-demo` from someone who does **not** have `customer-active`.

**That check is the whole design.** One calendar takes two completely different people, as your `emails/README.md` already spells out: an unpaid prospect booking a demo, and a paying customer booking a setup call. Without the branch, a customer booking a setup call lands in a sales pipeline and gets sold a plan they already own, two hours after their call.

| # | Stage | How the card moves | Purpose |
| --- | --- | --- | --- |
| 1 | Demo booked | Auto, on booking | Starts the clock |
| 2 | Confirmed | Auto, appointment status Confirmed | Confirmations are the cheapest no-show fix available |
| 3 | Showed | Auto, appointment status Showed | The honest denominator for close rate |
| 4 | No-show | Auto, appointment status No Show | Completely different follow-up. The email is already written |
| 5 | Price sent | Manual | Your README promises the price in writing after the call |
| 6 | Following up | Manual | Where deals actually sit and die |

**Won:** Sold. **Lost:** Not buying, with `lost_reason` set.

**Value:** set at stage 5, once you know which plan they are being quoted.

### Automation

| Trigger | Action |
| --- | --- |
| Customer Booked Appointment, calendar = demo, contact does NOT have `customer-active` | Create opportunity in Sales at Demo booked. Start the demo-prospect email sequence |
| Customer Booked Appointment, contact HAS `customer-active` | Do not create a Sales card. Move their Onboarding card to Setup call booked. Start the demo-customer sequence |
| Appointment Status = Confirmed | Move to Confirmed |
| Appointment Status = Showed | Move to Showed |
| Appointment Status = No Show | Move to No-show, send the no-show email |
| Stage = Following up, then 7 days no change | Task: "Chase or mark lost" |
| Status = Won | See Handoffs |

Stages 1 to 4 move themselves. You only ever drag 5 and 6 by hand.

That is deliberate. You are one person. A board that needs constant manual dragging stops being updated within a fortnight, and a stale pipeline is worse than no pipeline because you start trusting numbers that are wrong.

### What to read off this board

Close rate from **Showed**, not from Booked. Mixing no-shows into the denominator makes your pitch look weak when the real problem is attendance. Track those two separately and you can tell which one to fix.

---

## Pipeline 2: Onboarding

**Enters:** the PayFast notification fires with `event = subscription_payment`. Both plans. Self-serve buyers arrive here directly and never touch Sales.

| # | Stage | How the card moves | Purpose |
| --- | --- | --- | --- |
| 1 | Paid | Auto, webhook | Fires the welcome email for their plan |
| 2 | Login sent | Auto or manual | The site publicly promises login details within one business day |
| 3 | Setup call booked | Auto, calendar | Expected for Dominate, optional for Scale |
| 4 | Ad accounts connected | Manual | The real blocker. See below |
| 5 | First campaign live | Manual | The moment they got what they paid for |

**Won:** Live. Sets `first_live_date` and `onboarding-complete`. **Lost:** Refunded or cancelled before going live.

**Value:** their MRR, set from the webhook.

### Stage 2 is a published promise

Your checkout, FAQ, contact page and footer all state that login details arrive within one business day. That is a commitment you made in writing to PayFast during review. If it is not a stage you can see, it is a promise you will eventually break without noticing.

### Stage 4 is where onboarding dies

Getting access to somebody's Facebook Business Manager or Google Ads account is the single largest drop-off in every advertising platform, without exception. A large share of small South African businesses have a Facebook page but no Business Manager at all, so "just add me as a partner" is a fifteen minute support call, not a click.

Treat it accordingly:

- Chase automatically on day 2, day 5 and day 9 in this stage.
- Use `ad_account_status` to record which platforms are done, because it is rarely all or nothing.
- Anything sitting here past 14 days is a refund risk. Task yourself, do not wait.

### Automation

| Trigger | Action |
| --- | --- |
| Inbound webhook, `event` = `subscription_payment` | Create or update opportunity in Onboarding at Paid. Set value from `mrr`. Add `customer-active` and the plan tag. Send the plan's welcome email |
| Inbound webhook, `event` = `subscription_renewal` | Update the Retention card only. Never touch this pipeline |
| Stage = Paid, after login issued | Move to Login sent |
| Stage = Ad accounts connected, day 2 / 5 / 9 | Chase email, then SMS, then a task to phone |
| Stage = Ad accounts connected, day 14 | Task: "Refund risk, call today" |
| Status = Won | Set `first_live_date`, add `onboarding-complete`. See Handoffs |

### What to read off this board

**Days from Paid to First campaign live.** This is your most important number in the whole CRM.

A subscriber who has not seen a live campaign before their second invoice will cancel, and will often ask for the first month back. Everything else on this board exists to make that number smaller.

---

## Pipeline 3: Dominate delivery

**Enters:** Onboarding closes Won and `plan` is Dominate.

These customers sit in Delivery and Retention at the same time. That is correct. One board tracks the work you owe them, the other tracks whether they are staying.

| # | Stage | Purpose |
| --- | --- | --- |
| 1 | Intake | Offer, budget, service areas, what they actually sell |
| 2 | Strategy drafted | The plan, before anything gets built |
| 3 | Creative and copy built | Assets ready |
| 4 | Campaign built | Built in the platform, not yet spending |
| 5 | Client approved | Explicit sign-off before any money is spent |
| 6 | Launched | Live and spending |
| 7 | Optimising | First 30 days |

**Won:** Handed over. **Lost:** Cancelled mid-build.

**Value:** R1,599, same as their MRR. Do not put their ad budget here. Their ad spend is not your revenue, and mixing it in makes your pipeline total meaningless. The site says this in public and the CRM should agree.

### Stage 5 protects you

Done-with-you, plus real money being spent on ads, plus no recorded approval, is how you end up in a personal argument about a budget somebody insists they never agreed to.

Make the approval an artefact: an email reply, a form submission, a recorded call. Attach it to the contact. It costs you one extra stage and it is the cheapest insurance on this list.

### This pipeline covers the initial build only

Ongoing monthly optimisation must not live here as a card you drag forever. A board where everything sits in the last stage indefinitely tells you nothing.

Once handed over, ongoing work becomes recurring tasks against the contact, and the customer's status is tracked in Retention.

---

## Pipeline 4: Retention and churn save

**Enters:** Onboarding closes Won. Every customer, both plans.

| # | Stage | Trigger |
| --- | --- | --- |
| 1 | Month 1 | Just went live |
| 2 | Healthy | Renewing, spending, no flags |
| 3 | Quiet | No logins, no campaign changes |
| 4 | Payment failed | PayFast could not collect |
| 5 | At risk | Complaint, cancellation intent, or long quiet |
| 6 | Save attempt | You have actually reached out |
| 7 | Cancelling | Notice given, still paid up for this month |

**Lost:** Churned, with `churn_reason` set.

### Won is never used on this pipeline

A saved customer moves back to **Healthy**. The card does not close.

If saves closed as Won, the card would leave the board, and you would stop watching a customer who just told you they nearly left. Someone saved once is the highest-risk account you own. The only exit from this pipeline is leaving.

This is unusual, so write it on the board description or you will "fix" it in six months.

### Stage 4 is separate from stage 5 on purpose

A failed card is **involuntary** churn. The customer still wants the product. The fix is a payment link and a friendly nudge.

Someone who wants out is **voluntary** churn. The fix is a conversation about what went wrong.

Same stage means the wrong message goes to both. Involuntary churn is usually the larger of the two and by far the easier to recover, so mixing them buries your cheapest win.

Expect this to matter in South Africa: cards expire, limits get hit, and PayFast retries do not always succeed.

### Automation

| Trigger | Action |
| --- | --- |
| Onboarding Won | Create opportunity in Retention at Month 1 |
| Inbound webhook, `event` = `subscription_renewal` | Increment renewal count, update last paid date. If in Month 1, move to Healthy |
| No renewal received within expected window | Move to Payment failed. Send payment update link |
| Stage = Payment failed, day 3 and day 7 | Chase. Day 10, task to phone |
| Stage = At risk | Task to call within 24 hours |
| Status = Lost | Remove `customer-active`, set `churn_reason` |

Removing `customer-active` on churn matters. Leave it on and a returning customer is misrouted forever.

### What to read off this board

Monthly churn count, split voluntary against involuntary. If involuntary is the bigger number, your problem is billing, not your product, and billing is much cheaper to fix.

---

## Handoffs

```
/book-a-demo booking
   |
   +-- has customer-active? --> update Onboarding card, NO Sales card
   |
   +-- no tag --------------> Sales
                                 |
                               Won
                                 |
                        (they pay on the site)
                                 |
PayFast subscription_payment ---> Onboarding
                                     |
                                    Won
                                     |
                        +------------+------------+
                        |                         |
                   Retention              Delivery (Dominate only)
```

Sales closing Won does **not** create the Onboarding card. Payment does. Someone can agree on a call and never actually pay, and if the promise creates the card, your onboarding board fills with people who owe you money.

---

## Failure modes

Three things will break this. All three have already nearly happened.

### 1. Renewals re-onboarding everyone, every month

Only `subscription_payment` may create a card. `subscription_renewal` updates the Retention card and touches nothing else.

PayFast reuses the same subscription reference for every renewal, so the event name is the only thing separating "new customer" from "month seven of an existing one".

This filter lives in GoHighLevel, not in the repo. **Nothing in the codebase will catch it if it is changed or lost.** Two ways it fails:

- Filter missing or too loose: every existing customer re-onboards monthly.
- Filter set to the renewal event on the onboarding workflow: no new customer is ever onboarded, because first payments do not match.

Confirmed configured on 2026-08-25. Re-check whenever the webhook, the ITN route, or the onboarding workflow is touched.

### 2. Duplicate cards

A demo prospect who then buys on the site triggers both the Sales-Won handoff and the payment webhook.

Check for an existing open opportunity on that contact before creating one. GoHighLevel's Create/Update Opportunity action will update a match in the same pipeline, which helps, but do not rely on it alone across pipelines.

### 3. Backwards drags re-firing automation

Moving a card back re-triggers stage-entry workflows. A no-show who rebooks re-enters Demo booked and gets the confirmation sequence a second time.

Every stage automation needs a guard: a tag, or a "has this already run" check.

---

## Build order

1. Tags and custom fields. `customer-active` first, nothing else works without it.
2. Pipeline 2, Onboarding. It has paying customers in it today.
3. Pipeline 4, Retention. Catches the Onboarding handoff before customers pile up untracked.
4. Pipeline 1, Sales. Needs the `customer-active` branch on the demo calendar.
5. Pipeline 3, Delivery. Only once you have Dominate customers to put in it.

Onboarding first is deliberate. It is the only one with real money already flowing through it, and the only one where a gap costs you a refund this month.

---

## The four numbers

One per board. If you read nothing else:

| Board | Number | Why |
| --- | --- | --- |
| Sales | Close rate from Showed | Separates a weak pitch from an attendance problem |
| Onboarding | Days from Paid to First campaign live | Decides whether month two gets paid |
| Delivery | Days from Intake to Launched | Whether done-with-you is profitable at R1,599 |
| Retention | Monthly churn, voluntary vs involuntary | Whether to fix billing or fix the product |

---

## Related

- `web/lib/ghl.ts`: the exact webhook payload, field names and event values
- `web/app/api/payfast/itn/route.ts`: what fires the webhook, and when
- `emails/README.md`: why one calendar needs two email sequences
- `GO-LIVE-PAYFAST.md`: PayFast account status and what was promised at review
