/**
 * Builds the demo / setup call emails.
 *
 * Run: node emails/build.mjs
 *
 * Two people can land on the same booking calendar and they are not the same
 * person at all:
 *
 *   prospect  Has not paid. The call has to earn the sale, so the sequence
 *             explains, prepares, reminds, then follows up with the price.
 *   customer  Already paying. Selling to them again is insulting and wastes
 *             the call, so the sequence is about access, setup and getting a
 *             campaign live before the next invoice.
 *
 * Every file here is generated. Edit the copy in this file, run the build, and
 * paste the HTML into GoHighLevel. Editing the HTML directly gets overwritten.
 */

import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  BRAND,
  apptCard,
  checklist,
  cta,
  h1,
  h2,
  note,
  p,
  panel,
  panelNote,
  panelText,
  points,
  render,
  steps,
} from "./_shell.mjs";

const OUT = dirname(fileURLToPath(import.meta.url));

/** Both plans, quoted the same way the pricing section quotes them. */
const SCALE = "Scale at R599 a month";
const DOMINATE = "Dominate at R1,599 a month";
/** Same two plans as a heading, where the word Scale is not repeated. */
const SCALE_TITLE = "Scale, R599 a month";
const DOMINATE_TITLE = "Dominate, R1,599 a month";
const SPEND_NOTE =
  "Advertising spend is separate. Your subscription does not include the budget that goes to Meta, Google or TikTok.";

const rescheduleP = (extra) =>
  panel(
    panelText(
      "Something come up?",
      `Use the reschedule link in your calendar invite, or just reply to this email and tell us when suits. Moving it is no trouble. ${extra}`,
    ) + "\n" + panelNote("Times shown are South African time."),
  );

/* ------------------------------------------------------------------ *
 * Track A. Prospect: booked a demo, has not paid for anything.
 * ------------------------------------------------------------------ */

const prospect = [
  {
    file: "demo-prospect-1-confirmation.html",
    subject: "Your AI Ad Engine demo is booked",
    when: "Immediately after the booking.",
    title: "Your AI Ad Engine demo is booked",
    preheader: "Thirty minutes, on a screen share. Nothing to pay, nothing to prepare.",
    eyebrowText: "Booking confirmed",
    audience: "prospect",
    closing: "Questions before then, reply to this email or write to",
    body: [
      h1("You are booked in, {{contact.first_name}}."),
      p(
        "We will walk you through AI Ad Engine on a screen share and answer whatever you want to ask. Nothing to pay, and no obligation to sign up afterwards.",
      ),
      apptCard("Your call", "About 30 minutes, on a video call. The joining link is in your calendar invite."),
      h2("What we will cover"),
      steps([
        {
          title: "What your advertising looks like now",
          body: "What you have tried, what it cost, and where the leads are coming from today.",
        },
        {
          title: "The platform, on screen",
          body: "Building a campaign, writing the ad, setting a daily budget in Rands, and where the leads land afterwards.",
        },
        {
          title: "Whether it suits your business",
          body: "Including when it does not. We would rather tell you that on a call than after you have paid.",
        },
      ]),
      cta(BRAND.site, "Have a look around first"),
      note("Optional. Turning up with questions is more useful than turning up prepared."),
    ].join("\n"),
    panels: rescheduleP("Not turning up means someone else could have had the slot."),
  },

  {
    file: "demo-prospect-2-prep.html",
    subject: "Three things to bring to your demo",
    when: "A day after booking. Skip it if the call is less than 48 hours away.",
    title: "Three things to bring to your demo",
    preheader: "Rough numbers are fine. Nobody is marking you.",
    eyebrowText: "Before the call",
    audience: "prospect",
    closing: "Not sure about any of this, reply to this email or write to",
    body: [
      h1("Three things to bring, {{contact.first_name}}."),
      p(
        "You do not need to prepare anything. But the call is far more useful if you can answer these three, even roughly.",
      ),
      steps([
        {
          title: "What a customer is worth to you",
          body: "One job, one sale, one booking. If a customer is worth R800 to you, we can work out quickly whether paid ads add up. If they are worth R80 000, the maths is very different.",
        },
        {
          title: "Where your customers actually are",
          body: "One suburb, one city, the whole province. Ads get cheaper and better the tighter that circle is.",
        },
        {
          title: "Anything you have run before",
          body: "Boosted posts, an agency, a friend who set something up. What it cost and what came back. Even a bad result tells us something useful.",
        },
      ]),
      apptCard("Your call", "About 30 minutes. The joining link is in your calendar invite."),
      p(
        "It is not a sales ambush. If AI Ad Engine is wrong for your business we will say so on the call and you will have lost half an hour.",
        0,
      ),
    ].join("\n"),
    panels: rescheduleP("We would rather move it than lose it."),
  },

  {
    file: "demo-prospect-3-reminder-1-day.html",
    subject: "Your AI Ad Engine demo is tomorrow",
    when: "24 hours before the call.",
    title: "Your AI Ad Engine demo is tomorrow",
    preheader: "Same time as booked. The joining link is in your calendar invite.",
    eyebrowText: "Tomorrow",
    audience: "prospect",
    closing: "Anything you want covered on the call, reply to this email or write to",
    body: [
      h1("See you tomorrow, {{contact.first_name}}."),
      p("A quick reminder so it does not sneak up on you."),
      apptCard("Your call", "About 30 minutes, on a video call. The joining link is in your calendar invite."),
      p(
        "Be somewhere you can look at a screen if you can. We share ours and walk through the platform live, and that is hard to follow from a car.",
        0,
      ),
    ].join("\n"),
    panels: rescheduleP("Tomorrow no longer works? Send us a better day."),
  },

  {
    file: "demo-prospect-4-reminder-1-hour.html",
    subject: "Your demo starts in an hour",
    when: "1 hour before the call.",
    title: "Your demo starts in an hour",
    preheader: "The joining link is in your calendar invite.",
    eyebrowText: "In one hour",
    audience: "prospect",
    closing: "Cannot make it after all, reply to this email or write to",
    body: [
      h1("Starting in an hour, {{contact.first_name}}."),
      apptCard("Your call", "The joining link is in your calendar invite. Click it a minute or two early."),
      h2("Two small things"),
      checklist([
        {
          title: "Find a spot with decent signal",
          note: "We share a screen, so a stable connection beats a quiet room.",
        },
        {
          title: "Be somewhere you can look at a screen",
          note: "A laptop or desktop is easier than a phone, but a phone will do.",
        },
      ]),
      p("That is all. See you shortly.", 0),
    ].join("\n"),
    panels: "",
  },

  {
    file: "demo-prospect-5-after-call.html",
    subject: "What we covered, and what it costs",
    when: "About two hours after the call ends.",
    title: "What we covered, and what it costs",
    preheader: "The two plans, in plain numbers, so you can decide in your own time.",
    eyebrowText: "After the call",
    audience: "prospect",
    closing: "Anything still unclear, reply to this email or write to",
    body: [
      h1("Thanks for your time, {{contact.first_name}}."),
      p(
        "Here is the pricing in writing so you are not working off memory. No countdown, no expiring offer. Take the time you need.",
      ),
      h2("The two plans"),
      steps([
        {
          title: SCALE_TITLE,
          body: "You drive. The AI Ad Launcher builds the campaigns and the ads for Facebook, Instagram, Google and TikTok, and the CRM keeps the leads in one pipeline.",
        },
        {
          title: DOMINATE_TITLE,
          body: "Everything in Scale, plus we build and launch the campaigns with you, with priority onboarding and priority support.",
        },
      ]),
      p(`<strong style="color:#0b1220;">${SPEND_NOTE}</strong>`, 0, 15, 22),
      cta(BRAND.pricing, "Pick a plan"),
      h2("If it is not for you"),
      p(
        "That is a real answer and we would rather have it than a maybe. Tell us on reply and we will stop emailing you about it.",
        0,
      ),
    ].join("\n"),
    panels: panel(
      panelText(
        "Want a second look?",
        `Book another slot at <a href="${BRAND.book}" style="color:#0f6fd1;">aiadengine.co.za/book-a-demo</a> and bring whoever else needs to see it.`,
      ) + "\n" + panelNote("Cancel any time. See the refund and cancellation policy on the site."),
    ),
  },

  {
    file: "demo-prospect-6-no-show.html",
    subject: "We missed you on the demo",
    when: "About 30 minutes after a no-show. Only on the no-show branch.",
    title: "We missed you on the demo",
    preheader: "No hard feelings. Pick another slot whenever it suits.",
    eyebrowText: "Missed call",
    audience: "prospect",
    closing: "Rather ask by email than sit on a call, write to",
    body: [
      h1("We missed you, {{contact.first_name}}."),
      p(
        "You booked a demo and we held the slot, but you did not make it. Days run away with people, so this is not a complaint.",
      ),
      p("If you still want the walkthrough, pick a new time. It takes about a minute."),
      cta(BRAND.book, "Pick a new time", 6),
      h2("Or skip the call"),
      p(
        `If a call is not your thing, the pricing is on the site: ${SCALE}, or ${DOMINATE} if you want the campaigns built with you. ${SPEND_NOTE}`,
      ),
      p(
        "And if you have gone off the idea, reply with the word stop and we will leave you alone.",
        0,
      ),
    ].join("\n"),
    panels: "",
  },
];

/* ------------------------------------------------------------------ *
 * Track B. Customer: already paying, booking their setup call.
 * ------------------------------------------------------------------ */

const customer = [
  {
    file: "demo-customer-1-confirmation.html",
    subject: "Your setup call is booked",
    when: "Immediately after the booking.",
    title: "Your setup call is booked",
    preheader: "Not a sales call. We get your account live and your first campaign moving.",
    eyebrowText: "Setup call confirmed",
    audience: "customer",
    closing: "Anything you need before then, reply to this email or write to",
    body: [
      h1("You are booked in, {{contact.first_name}}."),
      p(
        "You are already subscribed, so nobody is going to sell you anything on this call. It exists to get your account live and your advertising moving.",
      ),
      apptCard("Your call", "About 30 minutes, on a video call. The joining link is in your calendar invite."),
      h2("What we do on the call"),
      steps([
        {
          title: "Check you can get in",
          body: "Your login is emailed within one business day of payment. If it has not arrived, tell us on the call and we will sort it there and then.",
        },
        {
          title: "Connect your ad accounts",
          body: "Facebook and Instagram, Google, TikTok. Whichever you actually want to run. This is the part people get stuck on alone, so we do it together.",
        },
        {
          title: "Get a campaign built",
          body: "On Dominate we build and launch it with you. On Scale we show you how the AI Ad Launcher does it so you can drive it yourself afterwards.",
        },
        {
          title: "Decide where leads land",
          body: "Which pipeline they drop into, who follows them up, and how fast. A lead nobody phones back is a wasted ad.",
        },
      ]),
      cta(`${BRAND.site}/welcome`, "See the setup steps"),
      note("Optional reading. The call covers all of it anyway."),
    ].join("\n"),
    panels: rescheduleP("Your subscription is already running, so the sooner we do this the better."),
  },

  {
    file: "demo-customer-2-prep.html",
    subject: "Bring these to your setup call",
    when: "A day after booking. Skip it if the call is less than 48 hours away.",
    title: "Bring these to your setup call",
    preheader: "Access, budget and your offer. Thirty minutes goes a lot further with these ready.",
    eyebrowText: "Before the call",
    audience: "customer",
    closing: "Not sure how to get any of these, reply to this email or write to",
    body: [
      h1("Come with these, {{contact.first_name}}."),
      p(
        "Half an hour is enough to get live, but only if we are not hunting for passwords. Tick off what you can before the call.",
      ),
      checklist([
        {
          title: "Admin access to your Facebook Page",
          note: "The Page itself, and the Meta ad account if you already have one. If you have neither, say so and we start clean.",
        },
        {
          title: "Your Google Ads account, if one exists",
          note: "Even an old one an agency built. We would rather take it over than run a second one against it.",
        },
        {
          title: "Where you want leads to land",
          note: "Your website, a booking link, or your phone. Anything is fine as long as somebody answers it.",
        },
        {
          title: "Your logo and a few real photos",
          note: "Three to five photos of actual work beat any stock image. Phone photos are fine.",
        },
        {
          title: "Your offer, in one sentence",
          note: "What someone gets and why they should call you and not the next name on the list.",
        },
        {
          title: "A monthly ad budget in Rands",
          note: `A number you are comfortable spending every month. ${SPEND_NOTE}`,
        },
        {
          title: "Who answers the leads",
          note: "You, a receptionist, a sales person. And how quickly they can call back.",
        },
      ]),
      apptCard("Your call", "About 30 minutes. The joining link is in your calendar invite."),
      p("Missing something on the list is not a problem. Come anyway and we work around it.", 0),
    ].join("\n"),
    panels: rescheduleP("Better to move it than to spend it looking for logins."),
  },

  {
    file: "demo-customer-3-reminder-1-day.html",
    subject: "Your setup call is tomorrow",
    when: "24 hours before the call.",
    title: "Your setup call is tomorrow",
    preheader: "Page access, ad budget, your offer. That is all you need on hand.",
    eyebrowText: "Tomorrow",
    audience: "customer",
    closing: "Anything you want covered, reply to this email or write to",
    body: [
      h1("See you tomorrow, {{contact.first_name}}."),
      p("Quick reminder, and the short version of what to have on hand."),
      apptCard("Your call", "About 30 minutes, on a video call. The joining link is in your calendar invite."),
      h2("Have these ready"),
      checklist([
        "Admin access to your Facebook Page and any ad accounts",
        "The monthly ad budget you are comfortable with, in Rands",
        "Your offer in one sentence, and a few photos of real work",
      ]),
      p(
        "Be at a computer if you can. We connect accounts live on the call, and that is painful on a phone.",
        0,
      ),
    ].join("\n"),
    panels: rescheduleP("Tomorrow no longer works? Send us a better day."),
  },

  {
    file: "demo-customer-4-reminder-1-hour.html",
    subject: "Your setup call starts in an hour",
    when: "1 hour before the call.",
    title: "Your setup call starts in an hour",
    preheader: "Be at a computer and logged into Facebook if you can.",
    eyebrowText: "In one hour",
    audience: "customer",
    closing: "Cannot make it after all, reply to this email or write to",
    body: [
      h1("Starting in an hour, {{contact.first_name}}."),
      apptCard("Your call", "The joining link is in your calendar invite. Click it a minute or two early."),
      h2("Three small things"),
      checklist([
        {
          title: "Be at a computer, not a phone",
          note: "We connect ad accounts on the call and the buttons live on desktop.",
        },
        {
          title: "Log into Facebook before we start",
          note: "Password resets in the middle of a call eat the whole half hour.",
        },
        {
          title: "Bring whoever handles the money",
          note: "If someone else approves the ad budget, get them on the call.",
        },
      ]),
      p("That is all. See you shortly.", 0),
    ].join("\n"),
    panels: "",
  },

  {
    file: "demo-customer-5-after-call.html",
    subject: "What happens now",
    when: "About two hours after the call ends.",
    title: "What happens now",
    preheader: "What is running, what to watch, and what not to touch in week one.",
    eyebrowText: "After the call",
    audience: "customer",
    closing: "Anything at all, reply to this email or write to",
    body: [
      h1("Good to speak, {{contact.first_name}}."),
      p("Here is where things stand and what to expect next, so nothing sits waiting on a memory."),
      h2("What happens next"),
      steps([
        {
          title: "Your campaigns start learning",
          body: "The platforms spend the first days working out who responds. Early numbers jump around. That is normal and not a sign anything is broken.",
        },
        {
          title: "Leads land in your pipeline",
          body: "Every enquiry lands in the CRM. Call them back fast. Speed of callback moves results more than any setting we changed today.",
        },
        {
          title: "Leave the settings alone for a week",
          body: "Switching a campaign off and on again resets that learning. If something looks wrong, message us before you change it.",
        },
        {
          title: "We check in on the numbers",
          body: "Spend, leads and cost per lead are all on your dashboard whenever you want them.",
        },
      ]),
      cta(`${BRAND.site}/contact`, "Get hold of us"),
      h2("Two things worth remembering"),
      checklist([
        {
          title: "Ad spend is billed by the platforms, not by us",
          note: SPEND_NOTE,
        },
        {
          title: "Your subscription renews monthly",
          note: `Cancel any time. The terms are at <a href="${BRAND.site}/refund-cancellation-policy" style="color:#0f6fd1;">aiadengine.co.za/refund-cancellation-policy</a>.`,
        },
      ]),
    ].join("\n"),
    panels: panel(
      panelText(
        "Need another session?",
        `Book one at <a href="${BRAND.book}" style="color:#0f6fd1;">aiadengine.co.za/book-a-demo</a>. Support sessions are part of your subscription, not an extra.`,
      ) + "\n" + panelNote("Times shown are South African time."),
    ),
  },

  {
    file: "demo-customer-6-no-show.html",
    subject: "You missed your setup call",
    when: "About 30 minutes after a no-show. Only on the no-show branch.",
    title: "You missed your setup call",
    preheader: "Your subscription is running. Let us get the advertising running too.",
    eyebrowText: "Missed call",
    audience: "customer",
    closing: "Rather sort it over email, write to",
    body: [
      h1("We held the slot, {{contact.first_name}}."),
      p(
        "You did not make the setup call. No drama, days get away from people. But there is a real cost to leaving it: you are paying for the platform every month whether or not your campaigns are live.",
      ),
      cta(BRAND.book, "Pick a new time", 6),
      h2("Rather not wait for a call?"),
      p(
        "You do not have to. Log in and start connecting your ad accounts yourself, and use the call for the parts you get stuck on.",
      ),
      points([
        {
          title: "No login yet?",
          note: "It is emailed within one business day of payment. If it has not arrived, reply here and we will resend it.",
        },
        {
          title: "Not sure the platform is right for you?",
          note: `Tell us honestly. The refund and cancellation terms are at <a href="${BRAND.site}/refund-cancellation-policy" style="color:#0f6fd1;">aiadengine.co.za/refund-cancellation-policy</a>, and we would rather sort it out than have you pay for something you do not use.`,
        },
      ]),
    ].join("\n"),
    panels: "",
  },
];

/* ------------------------------------------------------------------ */

const all = [...prospect, ...customer];

for (const email of all) {
  writeFileSync(join(OUT, email.file), render(email), "utf8");
}

console.log(`Wrote ${all.length} emails:`);
for (const email of all) {
  console.log(`  ${email.file.padEnd(36)} ${email.subject}`);
}

export { prospect, customer };
