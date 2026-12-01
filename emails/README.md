# Demo and setup call emails

One booking calendar (`/book-a-demo`) takes two very different people:

| Who | What the call is | What they need from us |
| --- | --- | --- |
| **Prospect**, has not paid | A demo | Reasons to turn up, then the price in writing |
| **Customer**, already paying | A setup call | Access, setup, and a campaign live before the next invoice |

Sending one sequence to both is what goes wrong. A paying customer who gets
"here is what it costs, pick a plan" two hours after their setup call has just
been sold something they already bought.

So there are two sequences of six.

## The files

Everything is generated. Edit the copy in `build.mjs`, then run:

```
node emails/build.mjs
```

Editing the `.html` files by hand works until the next build wipes it.

`_shell.mjs` holds the envelope (logo, white card, footer, legal lines) and the
blocks. Change the support address or the footer once there and all twelve
emails pick it up.

## Track A. Prospect (has not paid)

| # | File | Subject | Send |
| --- | --- | --- | --- |
| 1 | `demo-prospect-1-confirmation.html` | Your AI Ad Engine demo is booked | Immediately |
| 2 | `demo-prospect-2-prep.html` | Three things to bring to your demo | 1 day after booking, skip if the call is under 48 hours away |
| 3 | `demo-prospect-3-reminder-1-day.html` | Your AI Ad Engine demo is tomorrow | 24 hours before |
| 4 | `demo-prospect-4-reminder-1-hour.html` | Your demo starts in an hour | 1 hour before |
| 5 | `demo-prospect-5-after-call.html` | What we covered, and what it costs | 2 hours after the call ends |
| 6 | `demo-prospect-6-no-show.html` | We missed you on the demo | 30 minutes after a no-show |

Email 5 is the one that earns the money: pricing in writing, no expiring offer,
and an easy way to say no. Email 6 only fires on the no-show branch, never after
a call that happened.

## Track B. Customer (already paying)

| # | File | Subject | Send |
| --- | --- | --- | --- |
| 1 | `demo-customer-1-confirmation.html` | Your setup call is booked | Immediately |
| 2 | `demo-customer-2-prep.html` | Bring these to your setup call | 1 day after booking, skip if the call is under 48 hours away |
| 3 | `demo-customer-3-reminder-1-day.html` | Your setup call is tomorrow | 24 hours before |
| 4 | `demo-customer-4-reminder-1-hour.html` | Your setup call starts in an hour | 1 hour before |
| 5 | `demo-customer-5-after-call.html` | What happens now | 2 hours after the call ends |
| 6 | `demo-customer-6-no-show.html` | You missed your setup call | 30 minutes after a no-show |

Email 2 is the access checklist. It is the difference between a setup call that
ends with a live campaign and one that ends with "I will find that password and
email it to you".

## Wiring it up in GoHighLevel

The site already tells GHL who has paid. On a confirmed PayFast payment the
site posts to the purchase webhook (see `web/lib/ghl.ts`) with
`event: "subscription_payment"` and the plan in `plan` and `plan_name`.

1. **In the purchase workflow**, tag the contact `customer`, plus `plan-scale`
   or `plan-dominate` from the `plan` field. Do this on `subscription_payment`
   only, never on `subscription_renewal`.
2. **In the booking workflow**, trigger on Appointment booked for the demo
   calendar, then branch on the `customer` tag:
   - has the tag, send Track B
   - does not have the tag, send Track A
3. **Add a no-show branch** on appointment status, feeding email 6 of whichever
   track the contact is on.
4. **Guard against the tag arriving late.** Someone can book a demo on Monday
   and buy on Tuesday. Re-check the tag before each send rather than deciding
   the whole track at booking time, otherwise a new customer gets emails 3 to 5
   of the prospect track after they have paid.

### Merge fields used

Only two, both standard:

- `{{contact.first_name}}`
- `{{appointment.start_time}}`

If GHL is mapping the webhook's `plan_name` into a custom field you can add it,
but nothing here depends on it. The copy handles both plans by naming them where
the difference is real, so it stays honest for a Scale customer and a Dominate
customer reading the same email.

## Rules the copy sticks to

- Advertising spend is stated as separate from the subscription wherever money
  is mentioned. It is separate, and pretending otherwise creates refund requests.
- No invented results, no fake scarcity, no expiring discounts.
- The prospect track always offers a way out. The customer track always offers
  the refund and cancellation policy rather than hiding it.
- Plain English. If a term has to appear, it gets explained on the spot.
- Light background on purpose: GHL renders its compliance footer (postal address
  and unsubscribe) in dark text, and that footer is not hard-coded here, so it
  cannot appear twice.
