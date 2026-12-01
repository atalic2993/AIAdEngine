# Building the pipelines in GoHighLevel: step by step

The what and why is in `GHL-PIPELINES.md`. This is the doing.

Follow it in order. Each phase works on its own, so you can stop after any one of them and nothing is half-built.

GoHighLevel moves its menus around between versions. If a menu name here does not match what you see, look for the closest equivalent in the same section.

---

## Phase 0: Fields and tags

**Time: about 30 minutes. Do not skip. Nothing below works without it.**

### Step 1. Create the tags

Settings, then Tags, then Add Tag. Create these four exactly as written, all lowercase:

```
customer-active
plan-scale
plan-dominate
onboarding-complete
```

Spelling matters. Automations match these as text, so `Customer-Active` is a different tag and will silently fail to match.

### Step 2. Create the custom fields

Settings, then Custom Fields, then Add Field. Object is Contact for all of them.

| Field name | Type | Options |
| --- | --- | --- |
| Plan | Dropdown | Scale, Dominate |
| Payment reference | Text | |
| MRR | Number | |
| Business niche | Text | |
| Business address | Text | |
| Website | Text | |
| Ad account status | Dropdown | Not started, Requested, Partial, Connected |
| First live date | Date | |
| Lost reason | Dropdown | Too expensive, Wants an agency instead, No ad budget, Bad fit, Went quiet, Chose a competitor |
| Churn reason | Dropdown | Card failed and never fixed, No results yet, Ad budget dried up, Business closed, Too hard to use, Went to an agency, Got what they needed |

### Step 3. Write down the field keys

After saving each field, GoHighLevel shows a key like `contact.business_niche`. Copy them into a note.

You will need them when mapping the webhook, and hunting for them later one at a time is the slowest part of this whole build.

---

## Phase 1: Onboarding pipeline

**Build this one first. It is the only pipeline with real money already flowing through it.**

### Step 4. Create the pipeline

Opportunities in the left menu, then Pipelines, then Add Pipeline. Name it `Onboarding`.

Add these five stages in this order:

```
1. Paid
2. Login sent
3. Setup call booked
4. Ad accounts connected
5. First campaign live
```

Save.

### Step 5. Create the workflow that catches a payment

Automation, then Workflows, then Create Workflow, then Start from Scratch. Name it `New subscription to onboarding`.

Add a trigger: **Inbound Webhook**.

GoHighLevel shows you a webhook URL. **Check it against the one in your code.** Open `web/lib/ghl.ts` and compare it to `PURCHASE_WEBHOOK_FALLBACK`. If they differ, either put the new URL in the `GHL_PURCHASE_WEBHOOK_URL` environment variable in Vercel, or use the existing workflow instead of making a new one.

### Step 6. Teach the webhook what your data looks like

The trigger will not let you map fields until it has seen one real message.

You have two ways to do this:

- Wait for a real customer to pay, or
- Send it a sample. Any tool that can post JSON will do.

Until a sample arrives, every field dropdown in this workflow will be empty. This is the step people get stuck on.

### Step 7. Filter so renewals do not onboard anybody

On the trigger, add a filter:

```
event  equals  subscription_payment
```

**This is the single most important setting in your CRM.**

PayFast reuses the same subscription reference every month. Without this filter, every existing customer re-onboards on their billing date, gets the welcome email again, and reappears at the top of your pipeline.

Get it backwards, by filtering on `subscription_renewal`, and no new customer is ever onboarded at all, because a first payment does not match.

### Step 8. Add the actions

In this order:

1. **Create or Update Contact.** Map the incoming fields to your custom fields: `plan` to Plan, `payment_reference` to Payment reference, `business_niche` to Business niche, and so on down the list.
2. **Add Tag:** `customer-active`
3. **If/Else** on Plan: if Scale, add tag `plan-scale`. If Dominate, add tag `plan-dominate`.
4. **Create Opportunity.** Pipeline `Onboarding`, stage `Paid`, status Open, value from `amount`.
5. **Send Email.** The Scale or Dominate welcome email, on the matching branch of the If/Else.

Publish the workflow. A workflow left in draft does nothing and gives you no warning.

### Step 9. Test it before trusting it

Make a real R599 purchase on your own site with your own card, then refund yourself in PayFast.

This is worth the small fee. It proves the whole chain end to end: PayFast, your server, the webhook, the contact record, the tags and the card on the board. Every assumption above gets checked at once.

Confirm all five: contact created, custom fields filled, tags added, card sitting in Paid, welcome email received.

### Step 10. Add the chasers for ad account access

New workflow, name it `Ad account access chase`.

Trigger: **Pipeline Stage Changed**, pipeline `Onboarding`, stage `Ad accounts connected`.

Then: Wait 2 days, send email. Wait 3 more days, send SMS. Wait 4 more days, create a task to phone them. Wait 5 more days, create a task named "Refund risk, call today".

Add a condition before each step: stop if the opportunity has moved on. Otherwise you chase people who already finished.

**Why this stage gets its own workflow:** getting into somebody's Facebook Business Manager or Google Ads account is where onboarding dies, in every advertising platform, every time. Plenty of small businesses have a Facebook page but no Business Manager at all, so "just add me as a partner" turns into a fifteen minute phone call.

---

## Phase 2: Retention

### Step 11. Create the pipeline

Name it `Retention`. Seven stages:

```
1. Month 1
2. Healthy
3. Quiet
4. Payment failed
5. At risk
6. Save attempt
7. Cancelling
```

### Step 12. Hand off from Onboarding

New workflow: `Live customer to retention`.

Trigger: **Opportunity Status Changed**, pipeline `Onboarding`, status Won.

Actions:
1. Set First live date to today
2. Add tag `onboarding-complete`
3. Create Opportunity in `Retention` at `Month 1`, value the same MRR
4. If Plan is Dominate, also create an opportunity in `Dominate delivery` at `Intake`. Come back and add this after Phase 4.

### Step 13. Handle renewals

New workflow: `Monthly renewal`.

Trigger: Inbound Webhook, same URL, filtered on:

```
event  equals  subscription_renewal
```

Actions: update the contact's last paid date, and if their Retention card is in `Month 1`, move it to `Healthy`.

**It must not create anything.** No new opportunity, no welcome email, no tags. A renewal is not a sale.

### Step 14. Never close a save as Won

Set the pipeline so cards only ever close as **Lost**, meaning Churned.

A customer you saved moves back to `Healthy`. The card stays on the board.

If saves closed as Won, the card would leave, and you would stop watching the person who just told you they nearly left. Somebody saved once is the riskiest account you own.

Write this in the pipeline description or you will tidy it away in six months.

### Step 15. Remove the tag on churn

New workflow triggered on Retention status Lost:

1. Remove tag `customer-active`
2. Prompt for Churn reason

Removing that tag matters. Leave it on and a churned customer who later books a demo is treated as an existing subscriber and never enters your sales pipeline.

---

## Phase 3: Sales

### Step 16. Create the pipeline

Name it `Sales`. Six stages:

```
1. Demo booked
2. Confirmed
3. Showed
4. No-show
5. Price sent
6. Following up
```

### Step 17. Split the two kinds of booking

**This is the part that matters on this pipeline.**

Your one calendar at `/book-a-demo` takes two completely different people: a prospect who has not paid, and a customer booking a setup call. Your own `emails/README.md` already says sending one sequence to both is what goes wrong.

New workflow: `Demo booking router`.

Trigger: **Customer Booked Appointment**, your demo calendar.

First action: **If/Else** on whether the contact has tag `customer-active`.

- **Has the tag** (paying customer): do not create a Sales card. Move their Onboarding card to `Setup call booked`. Start the demo-customer email sequence.
- **No tag** (prospect): create an opportunity in `Sales` at `Demo booked`. Start the demo-prospect email sequence.

Get this wrong and a paying customer gets "here is what it costs, pick a plan" two hours after their setup call.

### Step 18. Let the calendar move the cards

Three small workflows, each triggered on **Appointment Status**:

| Status | Action |
| --- | --- |
| Confirmed | Move card to `Confirmed` |
| Showed | Move card to `Showed` |
| No Show | Move card to `No-show`, send the no-show email |

Stages 1 to 4 now move themselves. You only ever drag `Price sent` and `Following up` by hand.

That is on purpose. You are one person. A board that needs constant dragging stops being updated within a fortnight, and a stale board is worse than none because you start trusting numbers that are wrong.

### Step 19. Guard against repeat emails

A no-show who rebooks re-enters `Demo booked` and gets the confirmation sequence a second time.

Add a condition to the booking workflow: skip the sequence if the contact already has a "demo sequence sent" tag. Create that tag as part of the sequence.

---

## Phase 4: Dominate delivery

### Step 20. Create the pipeline

Name it `Dominate delivery`. Seven stages:

```
1. Intake
2. Strategy drafted
3. Creative and copy built
4. Campaign built
5. Client approved
6. Launched
7. Optimising
```

Value is R1,599, their subscription. **Not their ad budget.** Their ad spend is not your revenue, and adding it makes your pipeline total meaningless.

### Step 21. Connect the handoff

Go back to the workflow from Step 12 and add the Dominate branch: if Plan is Dominate, create an opportunity here at `Intake`.

### Step 22. Make stage 5 produce something you can keep

`Client approved` needs an artefact, not a memory. An email reply, a form submission, a recorded call. Attach it to the contact.

Done-with-you, plus real money being spent on ads, plus no record of approval, is how you end up personally arguing about a budget somebody insists they never agreed to. One extra stage is the cheapest insurance here.

---

## Phase 5: Close the reporting gap

**This one is code, not GoHighLevel.**

Right now your site throws away everything that is not a completed payment. `web/app/api/payfast/itn/route.ts` checks `payment_status !== "COMPLETE"` and answers PayFast without telling GoHighLevel anything.

That means two Retention stages have no trigger:

- `Payment failed`
- `Cancelling`

You would only notice a failed card by seeing that a renewal never arrived, roughly a week late. That is exactly the week when a failed card is still easy to fix.

### Step 23. Find out what PayFast actually sends

Your logs already capture it. Open the Vercel logs for the project and search:

```
[payfast:itn] no action
```

Every failed or cancelled notification PayFast has ever sent you is sitting in there with its real `payment_status` value. No documentation and no support ticket needed.

### Step 24. Forward those events

Once you know the real status values, the ITN route can send `subscription_failed` and `subscription_cancelled` to the same webhook, and the two dead stages get real triggers.

Small change to one file. Ask me when you want it.

---

## Order and timing

| Phase | What | Why this order |
| --- | --- | --- |
| 0 | Fields and tags | Everything depends on it |
| 1 | Onboarding | Real money already flows through it |
| 2 | Retention | Catches the handoff before customers pile up untracked |
| 3 | Sales | Needs `customer-active` from Phase 1 to exist first |
| 4 | Delivery | Only once you have a Dominate customer |
| 5 | The code gap | Before your first renewal, around 21 September |

Phases 0 and 1 in one sitting is the useful milestone. After that you are tracking every paying customer, and the rest can wait for a quiet afternoon.

---

## Before your first renewal

Your site went live on 21 August and billing is monthly, so your first renewal lands around **21 September**. Until then the renewal path has never met real PayFast traffic.

On the day, check one thing: that the customer's Retention card updated and **no new Onboarding card appeared**. If a new Onboarding card shows up, the renewal was misread as a new sale. Stop and fix it before the next billing date, or every customer re-onboards every month from then on.
