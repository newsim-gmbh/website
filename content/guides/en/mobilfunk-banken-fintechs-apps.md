---
status: freigegeben      # technical build status; English wording not yet reviewed by Max — see draftNotes
slug: mobilfunk-banken-fintechs-apps
title: "Mobile Service for Banks, Fintechs, and Apps: Your Own Tariffs as a Product"
seoTitle: "Mobile for Banks: Your Own Tariffs in the App | newSIM"
metaDescription: "Mobile service for banks, fintechs, and apps: your own tariffs without your own network. Models, in-app eSIM, TKG duties, market examples, and a worked example."
primaryKeyword: "Mobilfunk Bank eigene Tarife"
secondaryKeywords: ["neobank mobile", "fintech eSIM", "mobile in the app", "banking app phone tariff", "mobile insurance", "mobile as cross-selling"]
category: "Industries"
audience: ["Banks & Insurance", "Fintechs & Apps", "Companies & brands"]
author: "Max Engelke"
authorRole: "newSIM"
reviewedBy: "Matthias Engelke, CEO of newSIM"
published: "2026-12-19"
updated: "2026-12-19"
reviewed: "2026-12-19"
readingTime: 10
summary: "Banks, fintechs, and app providers can offer mobile service with their own tariffs without becoming a network operator. A partner supplies the network, platform, and usually the duties under the Telecommunications Act too. The app handles sales, payment, and customer contact. N26 and Revolut have shown since 2025 and 2026 what that looks like in Germany as an eSIM tariff in a banking app."
keyFacts:
  - label: "Own network needed?"
    value: "No. Network and platform come from a partner (MVNO or MVNE)."
  - label: "Market examples in Germany"
    value: "N26 SIM (since May 2025, Vodafone network), Revolut Mobile (since October 2026, Telefónica network)"
  - label: "Typical product form"
    value: "eSIM tariff, booked in the app, cancellable monthly"
  - label: "Most important design question"
    value: "Who is the end customer's contracting party: the bank or the mobile partner?"
  - label: "Legal framework"
    value: "Section 5 TKG (reporting obligation), Section 54 TKG (contract summary), Section 172 TKG (customer data), Section 3 TDDDG (telecommunications secrecy)"
  - label: "Banking app usage"
    value: "92% of online banking users use the app (Bitkom, May 2026)"
faq:
  - q: "Which banks in Germany offer their own phone tariffs?"
    a: "Well-known examples are N26 and Revolut. Since May 2025, N26 has offered eSIM tariffs on the Vodafone network with N26 SIM, with 1GLOBAL as the technology partner. Revolut launched Revolut Mobile on the Telefónica network in October 2026, also with 1GLOBAL. Both offerings are aimed at customers who hold an account with the respective bank."
  - q: "Why do neobanks offer phone contracts?"
    a: "Neobanks want their app to become the center of their customers' everyday life. A phone contract is a product almost everyone needs and pays for every month. According to trade press, people who manage their account and tariff in one app switch providers less often. On top of that comes additional revenue per customer."
  - q: "Who is my contracting party if I sign up for a phone tariff in a banking app?"
    a: "That depends on the model and is stated in the contract summary you receive before signing. For Revolut Mobile, trade press reports that 1GLOBAL is the contracting party, with Revolut brokering the contract and collecting the money. So the bank doesn't need to be a telecommunications provider itself."
  - q: "Can you activate an eSIM directly in a banking app?"
    a: "Yes, N26 and Revolut both show this: booking, activation, and management all happen in the app. Technically, the mobile partner supplies the eSIM profile, and the app guides the customer through installation. Whether this works directly in your own app with your partner depends on their interfaces."
  - q: "Can a bank use data from the mobile contract for financial products?"
    a: "Only to a very limited extent. Call data is subject to telecommunications secrecy under Section 3 TDDDG and may generally only be used to provide the service. Everything else is additionally governed by the GDPR and banking secrecy. Clarify the data flow with your data protection team before you plan anything."
  - q: "Can an insurer offer its own mobile tariff?"
    a: "Yes, the principle is the same as for banks: a partner supplies the network and platform, and the insurer sells the tariff under its own brand. Bundles with phone insurance, or benefits for existing customers, are an obvious fit. Duties and the contracting-party question are governed by the model you choose."
  - q: "How long does it take to integrate mobile service into an app?"
    a: "For the mobile side, reseller models typically take a few weeks. At newSIM, that's 4 to 6 weeks as an example, from signed NDA to commercial launch. How long integration into your own app takes depends mainly on your IT capacity and your approval processes."
howTo:
  name: "Launching Mobile Service With Your Own Tariffs in a Bank or Fintech App"
  steps:
    - "Define your goal: customer retention, additional revenue, or a bundled product – with a measurable metric attached."
    - "Decide on the contracting party: the mobile partner (reseller model) or your own role as provider (MVNE model)."
    - "Shape the product: two to three tariffs, eSIM and SIM card or eSIM only, optionally a travel eSIM."
    - "Plan the integration: embed the partner's order flow, or build your own flow via API."
    - "Bring in data protection, compliance, and legal review: data flows, contract summary, identity-verification procedures."
    - "Launch a pilot with a subset of customers, measure the metrics, then roll out."
sources:
  - title: "N26 enters the German telecommunications market with mobile contracts (7 May 2025)"
    publisher: "N26"
    url: "https://n26.com/de-de/presse/pressemitteilung/n26-steigt-mit-mobilfunkvertraegen-in-den-deutschen-telekommunikationsmarkt-ein"
  - title: "Revolut Mobile has launched: who the neobank's phone tariff is worth it for (16 Oct 2026)"
    publisher: "inside-digital.de"
    url: "https://www.inside-digital.de/news/revolut-mobile-ist-gestartet-fuer-wen-sich-der-handytarif-der-neobank-lohnt/amp"
  - title: "Tap to switch: Klarna expands into mobile phone plans (18 Jun 2025)"
    publisher: "Klarna"
    url: "https://www.klarna.com/international/press/tap-to-switch-klarna-expands-into-mobile-phone-plans-with-flexible-no-hassle/"
  - title: "The bank as phone provider: how N26, Revolut, and Klarna want to shake up the mobile market (1 Jul 2025)"
    publisher: "t3n"
    url: "https://t3n.de/news/klarna-n26-revolut-mobilfunk-1694688/"
  - title: "A quarter want AI to decide on their finances (21 May 2026)"
    publisher: "Bitkom"
    url: "https://www.bitkom.org/Presse/Presseinformation/Ein-Viertel-will-KI-ueber-Finanzen-entscheiden-lassen"
  - title: "Section 5 TKG – Reporting obligation"
    publisher: "Federal Ministry of Justice / gesetze-im-internet.de"
    url: "https://www.gesetze-im-internet.de/tkg_2021/__5.html"
  - title: "Section 54 TKG – Contract conclusion and contract summary"
    publisher: "Federal Ministry of Justice / gesetze-im-internet.de"
    url: "https://www.gesetze-im-internet.de/tkg_2021/__54.html"
  - title: "Section 172 TKG – Data for information requests by security authorities"
    publisher: "Federal Ministry of Justice / gesetze-im-internet.de"
    url: "https://www.gesetze-im-internet.de/tkg_2021/__172.html"
  - title: "Section 3 TDDDG – Confidentiality of communications, telecommunications secrecy"
    publisher: "Federal Ministry of Justice / gesetze-im-internet.de"
    url: "https://www.gesetze-im-internet.de/ttdsg/__3.html"
  - title: "Identity verification procedures for prepaid mobile services"
    publisher: "Bundesnetzagentur"
    url: "https://www.bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/OeffentlicheSicherheit/IdentverfahrenPrepaid/artikel.html"
related: ["white-label-mobilfunk", "branded-reseller-oder-white-label", "eigene-esim-sim-karte-anbieten"]
productLinks: ["/use-cases/banken-versicherungen", "/produkte/white-label-reseller", "/developer/api"]
cta:
  title: "Mobile service as a product in your app"
  text: "Want to offer your customers their own mobile tariff? In a conversation, we'll show you which model fits your bank or app and how the integration works. We'll discuss terms in person."
  button: "Schedule a call"
  href: "/kontakt"
draftNotes:
  - "Automated translation (Claude) of content/guides/mobilfunk-banken-fintechs-apps.md, as of 2026-12-20. Not yet reviewed by Max for English wording/accuracy — check before merging to main."
  - "related field intentionally omits mvne-anbieter-deutschland (still a draft, not approved) — matches the German source's locale-independent link-filtering behavior; the in-body reference to the MVNE-providers guide likewise renders as plain text, not a link, until that guide is approved."
---

Offering mobile service as a bank with your own tariffs works without your own network: a partner supplies the network and platform, your app sells the tariff. N26 and Revolut show in Germany what that looks like as an eSIM tariff in a banking app. This guide is aimed at banks, insurers, fintechs, and app providers. It explains the reasons, the models, the technology, the duties, and a fictional business case. As of December 2026.

## Why do banks and fintechs offer their own mobile tariffs?

Banks and fintechs offer their own mobile tariffs to tie customers more closely to their app, generate additional revenue, and bring an everyday contract into their offering. A phone contract is a product almost every customer needs and pays for every month.

Three reasons stand out:

- **Customer retention:** people who manage their account and phone contract in one app switch providers less often. That's how t3n describes the logic behind the offerings from N26, Revolut, and Klarna (July 2025).
- **Cross-selling:** mobile service adds a benefit to the account that customers immediately understand. Bundles with an account model, credit card, or insurance are an obvious fit.
- **App usage:** the banking app is the most important access point to the bank for most online banking users. According to Bitkom (May 2026, 1,004 respondents), 84% of Germans use online banking, and 92% of them via the app. A mobile tariff gives another reason to open the app: checking usage, topping up data, viewing the invoice.

A fourth reason is often cited: more data about customers. Caution is warranted here. Call data is subject to telecommunications secrecy and is not a marketing resource (more on this in the duties section).

## Which banks and fintechs already offer mobile service?

In Germany, N26 has offered its own mobile tariffs in its app since May 2025, and Revolut since October 2026. Internationally, Klarna launched in the US in June 2025. All three work with specialized technology partners and own no network of their own.

| Provider | Market and launch | Network | Technology partner | Product form |
|---|---|---|---|---|
| N26 SIM | Germany, May 2025 | Vodafone (5G) | 1GLOBAL | eSIM, booked in the app, cancellable monthly, N26 customers only |
| Revolut Mobile | Germany, October 2026 | Telefónica (o2) | 1GLOBAL (contracting party) | eSIM, booked in the app, cancellable monthly, Revolut account required |
| Klarna | US, June 2025 (UK and Germany announced) | AT&T | Gigs | eSIM, activated in the Klarna app |

*As of December 2026, figures per the providers' own press releases and trade press (see sources).*

Three patterns stand out:

- **eSIM only:** none of the three ships SIM cards. That fits purely digital customers, but excludes devices without eSIM.
- **Tied to the account:** the tariff is only available to existing customers. It's a benefit of the account, not a standalone product on the market.
- **Division of labor:** according to t3n, the technology partners handle activation and billing, while the banks handle sales, marketing, and customer service.

For Revolut Mobile, according to inside-digital.de, 1GLOBAL Germany Operations GmbH is the contracting party. Revolut brokers the contract and collects the money. This question — who is the contracting party — is the most important fork in the road for any bank.

## What models exist for mobile service in the app?

For mobile service in the app, there are three product forms and two role models. The product form determines what the customer buys. The role model determines who is the contracting party and who carries the duties.

**Product forms:**

| Product form | What the customer gets | Suited for | Effort for you |
|---|---|---|---|
| Own tariff (main contract) | German phone number, calls, SMS, data, number portability | Banks and apps with a broad customer base | Medium: tariff selection, sales, support |
| eSIM in the app | The same tariff, booking and activation with no postal step | Digital customers, neobanks | Medium to high: integration into the app |
| Travel eSIM | Data package for trips abroad, usually without a phone number | Credit card, travel, and insurance products | Low: an add-on alongside the core business |

**Role models:**

- **Reseller model:** the mobile partner is the end customer's contracting party and carries the duties under the Telecommunications Act (TKG). You sell under your own brand. As a White Label Reseller, you additionally set the prices and bill the customer yourself. The differences are explained in the guide [Branded Reseller or White Label](/guides/branded-reseller-oder-white-label).
- **MVNE model:** you become the provider yourself, with full customer ownership. An MVNE (Mobile Virtual Network Enabler, a platform service provider in the background) supplies the technology and network connectivity. You then also carry the regulatory compliance. More on this in the guide [What is an MVNE?](/guides/was-ist-ein-mvne).

For most banks, the reseller model is the faster start. Anyone wanting their own mobile customers long-term, with all rights and duties, should look at the MVNE model.

## How does the mobile tariff technically get into the app?

The mobile tariff reaches the app via an order flow: either the partner's ready-made flow in your design, or your own flow that talks to the partner's platform via a programming interface (API). This always includes identity verification, eSIM provisioning, and billing.

The building blocks at a glance:

- **Order flow:** tariff selection, phone number (new or ported), customer data, payment, summary. Many partners offer this as a white-label solution that can be embedded in your app or website.
- **API connection:** your systems create orders, query status, and receive responses. Typical functions are activation, number portability, tariff changes, and usage data.
- **eSIM provisioning:** the partner generates the eSIM profile. The customer receives an activation code or installs the profile directly from the app. How this works technically is explained in the guide [Offer your own eSIM](/guides/eigene-esim-sim-karte-anbieten).
- **Online identification:** customer data must be collected before activation, and for prepaid, additionally verified. A bank already knows its customers from account opening. Whether and how this data may be used is something to clarify with data protection and your partner.
- **Payment:** direct debit from the account, or a charge within the app. For Revolut, according to inside-digital.de, the bank collects the money even though 1GLOBAL is the contracting party.

The process from order to invoice is described step by step in the guide [White Label Mobilfunk](/guides/white-label-mobilfunk).

## What duties apply to banks with their own mobile tariff?

The duties under the TKG are carried by whoever is the contracting party toward the customer for the mobile service. In the reseller model, that's the mobile partner; in the MVNE model, it's your own company. On top of that come the duties you already have as a bank.

**Duties of the mobile provider (selection):**

- **Reporting obligation (Section 5 TKG):** anyone providing publicly available telecommunications services commercially must report this to the Bundesnetzagentur.
- **Contract summary (Section 54 TKG):** before signing, the consumer receives a free summary with the provider, the service, prices, and the term.
- **Customer data (Section 172 TKG):** name, address, and date of birth are collected before activation. For prepaid, name and date of birth must be verified. The Bundesnetzagentur is currently revising its requirements for identity-verification procedures; a consultation hearing is scheduled for January 2027.
- **Telecommunications secrecy (Section 3 TDDDG):** anyone providing the service or involved in providing it may only use communications and call data for the service itself. This generally rules out using it for financial products or advertising.

**Duties as a bank or insurer (selection):**

- **Data protection and banking secrecy:** which account data goes to the mobile partner needs a legal basis and a clear agreement.
- **Compliance:** clarify whether your internal governance and your regulator impose requirements for selling non-banking products.
- **Transparency:** customers should clearly see who the contracting party is for the phone tariff and where to turn in case of disruptions.

This section gives an overview and is not a substitute for legal advice. Have your specific model reviewed legally before launch.

## Does a mobile tariff pay off for a bank? A fictional worked example

A mobile tariff pays off for a bank if enough existing customers book it and the retention effect is measurable. The following example is fictional and meant only to show the logic.

Assumptions for a fictional direct bank: 400,000 active app customers. 1.5% book a tariff in the first year. The contribution margin per contract is €3 a month. The account cancellation rate is 8% a year. For customers with a mobile tariff, it drops to 6%. A retained account brings €90 in revenue a year.

| Item (fictional) | Calculation | Result per year |
|---|---|---|
| Mobile customers after 12 months | 400,000 × 1.5% | 6,000 contracts |
| Mobile contribution margin | 6,000 × €3 × 12 ÷ 2 (ramp-up over the year, average half the customer count) | approx. €108,000 |
| Accounts retained through loyalty (simplified) | 6,000 × (8% − 6%) | 120 accounts |
| Revenue from retained accounts | 120 × €90 | €10,800 |
| One-off costs (integration, marketing) | Assumption | − €80,000 |
| Ongoing costs (support, operations at the bank) | €3,000 × 12 | − €36,000 |
| **Year 1 result** | | **approx. €2,800** |

In the first year, the tariff just about covers its costs. From the second year on, the one-off costs disappear, and the full customer base pays for the whole year. Three levers are decisive: the take-up rate, the contribution margin per contract, and the measured retention effect. Measure retention in a pilot with a control group instead of assuming it.

What cost blocks a mobile brand generally has is shown in the guide [MVNO costs in Germany](/guides/mvno-kosten-deutschland).

## Checklist: how do you launch mobile service in your app?

You launch mobile service in your app in six steps: goal, contracting party, product, integration, review, and pilot. The checklist helps you avoid missing a question.

1. **Define your goal:** is it about retention, additional revenue, or a bundled product? Set a metric, such as the cancellation rate or the take-up rate.
2. **Decide on the contracting party:** should the mobile partner be the contracting party, or your own company?
3. **Shape the product:** two to three tariffs are enough to start. Decide whether you offer eSIM only or SIM cards too.
4. **Plan the integration:** the partner's ready-made order flow, or your own flow via API?
5. **Bring in reviews:** involve data protection, compliance, and legal early.
6. **Launch a pilot:** start with a subset of customers, measure, then roll out.

**Questions for your mobile partner:**

- Who is the end customer's contracting party, and who carries the duties under the TKG?
- What functions does the API offer, and are there real-time responses?
- How is the eSIM provisioned, and how quickly is it active?
- Is identity verification integrated into the order flow?
- Is there a minimum volume, and can you switch models later?
- Who handles 1st- and 2nd-level support?

An overview of providers in Germany can be found in the guide [MVNE Providers in Germany](/guides/mvne-anbieter-deutschland).

> **From practice:** newSIM names banks and insurers as their own use case on its website: mobile service as a cross-selling and retention product. The White Label Reseller and the White Label MVNE Platform are recommended there. According to the website, the newSIM API offers the same functional scope as the Telnology® platform, including order management, activation, number portability, and billing and rating. Online identification is integrated into newSIM's order flow, and the eSIM is active within a few minutes of ordering.

## When does newSIM fit – and when not

newSIM fits if you want to offer mobile service under your own brand and don't want to take on the regulatory burden yourself. For banks wanting a different network, or a pure travel product, more suitable paths exist.

- **Fits:** you want your own tariff on the Telefónica network (LTE/5G) under your own brand. With the [White Label Reseller](/produkte/white-label-reseller), you set the prices, collect the direct-debit mandate yourself, and issue the invoice. It carries the note "mobile service in the name and for the account of newSIM GmbH."
- **Fits:** you don't want to act as a telecommunications provider yourself. For Branded and White Label Reseller, newSIM is the end customer's contracting party toward the Bundesnetzagentur and takes on regulatory compliance.
- **Fits:** you want to embed the order into your customer journey. For this, there's the [newSIM API](/developer/api), plus an order flow, white-label app, and customer portal as building blocks. Details on this industry case are at [Banks & Insurance](/use-cases/banken-versicherungen).
- **Fits:** you want full customer ownership later. The White Label MVNE Platform is designed for that, and a model switch can usually be worked out in conversation.
- **Doesn't fit:** you need the Telekom or Vodafone network. newSIM has no network of its own and works with Telefónica.
- **Doesn't fit:** you're only looking for a worldwide travel eSIM as a card perk. In that case, specialized travel-eSIM providers are the more direct route.
- **Good to know:** there's no minimum volume. newSIM states terms in a personal conversation.
