---
status: freigegeben      # technical build status; English wording not yet reviewed by Max — see draftNotes
slug: white-label-mobilfunk
title: "White Label Mobile: How It Works From Checkout to Invoice"
seoTitle: "White Label Mobile: Process to the Invoice | newSIM"
metaDescription: "White Label mobile service step by step: ordering, ID verification, eSIM, number portability, invoice, and direct debit. Who does what, what's on the invoice?"
primaryKeyword: "White Label Mobilfunk"
secondaryKeywords: ["White Label SIM", "mobile under your own brand", "White Label tariffs", "White Label Reseller", "white label mobile provider", "customer ownership", "commercial ownership", "mobile invoice own brand"]
category: "Models & Costs"
audience: ["Utilities & ISPs", "Retailers", "Companies & brands"]
author: "Max Engelke"
authorRole: "newSIM"
reviewedBy: "Matthias Engelke, CEO of newSIM"
published: "2026-12-19"
updated: "2026-12-19"
reviewed: "2026-12-19"
readingTime: 11
summary: "White Label mobile service means: you sell mobile tariffs under your own brand, while a platform partner supplies the network, billing system, and regulatory compliance. As a White Label Reseller, you set the prices, collect the direct-debit mandate, and issue the invoice. The platform partner remains the end customer's contracting party. An order runs through eight steps, from ordering through ID verification, eSIM, and number portability to invoicing and service."
keyFacts:
  - label: "What you're responsible for"
    value: "Brand, end-customer prices, direct-debit mandate, invoice, 1st-level support, receivables management"
  - label: "What the platform partner is responsible for"
    value: "Network, platform, rating, SIM and eSIM, number portability, 2nd-level support, regulation"
  - label: "End customer's contracting party"
    value: "At newSIM: newSIM (customer ownership), visible in the invoice note"
  - label: "Process per customer"
    value: "8 steps: order, contract info, ID check, SIM/eSIM, porting, rating, invoice, service"
  - label: "Key rules"
    value: "Section 54 TKG (contract summary), Section 59 (porting), Section 61 (suspension), Section 62 (invoice content)"
  - label: "Direct debit"
    value: "Bundesbank creditor ID required; customers can reclaim within 8 weeks"
faq:
  - q: "What does White Label mobile service mean?"
    a: "White Label mobile service means a company sells mobile tariffs under its own brand without operating its own network. Network connectivity, the billing system, and regulatory compliance come from a platform partner in the background. The customer only ever sees the company's brand: in the order flow, the app, the invoice, and the hotline."
  - q: "What is a White Label SIM?"
    a: "A White Label SIM is a SIM card or eSIM sold under the brand of a provider without its own network. Technically it works on a network operator's network — at newSIM, the Telefónica network. Whether the card or packaging is printed with your logo is something you clarify with your platform partner."
  - q: "Who issues the invoice in White Label mobile service?"
    a: "In the White Label Reseller model, you issue the invoice under your own brand and collect the amount by direct debit. The billing data comes from the platform partner's system. In the Branded Reseller model, by contrast, the platform partner handles invoicing and collections."
  - q: "What does \"in the name and for the account of\" mean on a phone bill?"
    a: "The note shows that the invoice issuer is not itself the contracting party for the mobile service, but is billing on behalf of another company. For newSIM's White Label Reseller, it reads \"mobile service in the name and for the account of newSIM GmbH.\" The brand and the prices belong to the reseller; the contracting party toward the Bundesnetzagentur is newSIM."
  - q: "Do I need a creditor ID for White Label mobile service?"
    a: "Yes, if you collect via SEPA direct debit yourself as a White Label Reseller. In Germany, the creditor identification number is issued by the Deutsche Bundesbank. Your bank must also agree to the direct-debit collection."
  - q: "What happens if a customer reverses the direct debit?"
    a: "A customer can reclaim an authorized SEPA core direct debit within eight weeks without giving a reason. You therefore need a process for reversed debits, including payment reminders and dunning. A suspension for payment default is only permitted under Section 61 TKG once arrears reach 100 euros and after written notice with two weeks' lead time."
  - q: "Who handles number portability for a White Label brand?"
    a: "The technical process of number portability is usually handled by the platform partner — at newSIM, end to end. Your order flow must capture name, address, date of birth, and phone number exactly as they're held with the previous provider. If the data doesn't match, the porting fails."
howTo:
  name: "White Label Mobile: A Customer Order From Checkout to Invoice"
  steps:
    - "Order: the customer chooses a tariff, phone number, SIM form factor, and payment method in your order flow and grants the direct-debit mandate."
    - "Contract information: the customer receives the contract summary and orders via a clearly labeled order button."
    - "Data and identity: name, address, and date of birth are collected before activation; for prepaid, they're additionally verified."
    - "Provisioning: the platform provisions the eSIM profile or ships the SIM card and activates the connection."
    - "Number portability: the existing number is transferred on the agreed day, at the latest on the following business day."
    - "Usage and rating: the platform records call data and rates it according to the booked tariff."
    - "Invoice and direct debit: you issue the monthly invoice under your own brand and collect the amount via SEPA direct debit."
    - "Service: your team answers customer queries at 1st level, technical cases go to the platform partner's 2nd level."
sources:
  - title: "Section 54 TKG – Contract conclusion and contract summary"
    publisher: "Federal Ministry of Justice / gesetze-im-internet.de"
    url: "https://www.gesetze-im-internet.de/tkg_2021/__54.html"
  - title: "Section 59 TKG – Switching providers and number portability"
    publisher: "Federal Ministry of Justice / gesetze-im-internet.de"
    url: "https://www.gesetze-im-internet.de/tkg_2021/__59.html"
  - title: "Section 61 TKG – Selective suspension to protect against costs, suspension for payment default"
    publisher: "Federal Ministry of Justice / gesetze-im-internet.de"
    url: "https://www.gesetze-im-internet.de/tkg_2021/__61.html"
  - title: "Section 62 TKG – Invoice content, partial payments"
    publisher: "Federal Ministry of Justice / gesetze-im-internet.de"
    url: "https://www.gesetze-im-internet.de/tkg_2021/__62.html"
  - title: "Section 172 TKG – Data for information requests by security authorities"
    publisher: "Federal Ministry of Justice / gesetze-im-internet.de"
    url: "https://www.gesetze-im-internet.de/tkg_2021/__172.html"
  - title: "Switching providers and moving"
    publisher: "Bundesnetzagentur"
    url: "https://www.bundesnetzagentur.de/DE/Vportal/TK/InternetTelefon/Wechsel/artikel.html"
  - title: "Creditor identification number"
    publisher: "Deutsche Bundesbank"
    url: "https://www.bundesbank.de/de/aufgaben/unbarer-zahlungsverkehr/serviceangebot/sepa/glaeubiger-identifikationsnummer"
  - title: "Section 675x BGB – Right to reimbursement for an authorized payment transaction (direct debit)"
    publisher: "Federal Ministry of Justice / gesetze-im-internet.de"
    url: "https://www.gesetze-im-internet.de/bgb/__675x.html"
  - title: "Section 312j BGB – Special duties in electronic commerce with consumers"
    publisher: "Federal Ministry of Justice / gesetze-im-internet.de"
    url: "https://www.gesetze-im-internet.de/bgb/__312j.html"
  - title: "BREKO White Label Mobile"
    publisher: "BREKO eG"
    url: "https://breko-eg.de/breko-white-label-mobilfunk/"
related: ["branded-reseller-oder-white-label", "eigene-esim-sim-karte-anbieten", "mobilfunk-stadtwerke-glasfaser"]
productLinks: ["/produkte/white-label-reseller", "/markenbaukasten", "/developer/api"]
cta:
  title: "White Label mobile service with your brand"
  text: "In a conversation, we'll walk through your process from checkout to invoice and clarify which tasks you take on yourself and which building blocks you add. No minimum commitment."
  button: "Schedule a call"
  href: "/kontakt"
draftNotes:
  - "Automated translation (Claude) of content/guides/white-label-mobilfunk.md, as of 2026-12-20. Not yet reviewed by Max for English wording/accuracy — check before merging to main."
---

White Label mobile service means: you sell mobile tariffs under your own brand, and a platform partner supplies the network, billing system, and regulatory compliance in the background. In the White Label Reseller model, you additionally set the prices yourself, collect the direct-debit mandate, and issue the invoice. This guide shows the process step by step: from checkout through ID verification, eSIM, and number portability to invoicing and customer service. It's aimed at utilities, fiber providers, retailers, and companies who want to understand how it operates before they start. As of December 2026.

## What is White Label mobile service?

White Label mobile service is mobile service that a company sells under its own brand, while a platform partner operates network connectivity, the billing system, and regulatory compliance. "White label" literally means the product arrives neutral and takes on your brand.

The customer only ever sees your brand: website, order flow, app, invoice, and hotline. In the background, the connection runs on a network operator's network. Access to it is provided by a platform partner, usually a virtual mobile network operator without its own radio network (MVNO) or a platform service provider (MVNE). How these roles differ is explained in the guide [MVNO, MVNE, and MVNA compared](/guides/mvno-mvne-mvna-unterschied).

The term isn't used consistently in the market. Some people mean any offering sold under someone else's brand. This guide describes the **White Label Reseller** model: you determine prices and margin yourself and take on invoicing, direct debit, and first-line customer contact in return. In the Branded Reseller model, by contrast, you sell ready-made tariffs for a commission. A direct comparison is shown in the guide [Branded Reseller or White Label](/guides/branded-reseller-oder-white-label).

The model has also reached industry associations. BREKO eG offers its members mobile service with newSIM under the name "BREKO White Label Mobile." According to BREKO eG, a later switch from the Branded to the White Label model is possible.

## How does White Label mobile service work from checkout to invoice?

A customer order in White Label mobile service runs through eight steps: ordering, contract information, ID verification, provisioning, number portability, rating, invoicing with direct debit, and service. For the customer, every step carries your brand.

1. **Order at checkout:** the customer chooses a tariff, phone number, SIM form factor, and payment method. They provide a new phone number or request porting of their existing one. As a White Label Reseller, you collect the SEPA direct-debit mandate yourself here.
2. **Contract information and order button:** consumers receive a free EU-standard contract summary before ordering (Section 54 TKG). If that's technically not possible beforehand, the contract only takes effect once the customer confirms it in text form after receiving it. The order button must be clearly labeled, for example "order with obligation to pay" (Section 312j BGB).
3. **Data and identity:** name, address, and date of birth are collected before activation (Section 172 TKG). For prepaid, name and date of birth are additionally verified. For fixed-term contracts, a creditworthiness check usually follows. Details on identity verification and eSIM technology are in the guide [Offer your own eSIM](/guides/eigene-esim-sim-karte-anbieten).
4. **Provisioning of SIM or eSIM:** the platform links the SIM, phone number, and tariff. The customer receives an activation code for the eSIM profile or a SIM card by mail. The connection is then activated.
5. **Number portability:** the existing number is transferred on the agreed day, at the latest on the following business day (Section 59 TKG). For this, name, address, date of birth, and phone number must match between the old and new provider. End customers may not be charged fees for porting.
6. **Usage and rating:** the network generates call detail records, or CDRs, for calls, SMS, and data. In rating, the billing system evaluates every record according to the booked tariff. It checks whether the usage is included in the flat rate or costs extra, for example for premium numbers or roaming outside the EU.
7. **Invoice and direct debit:** the monthly invoice is built from the rated data, the base fee, and booked options. You issue the invoice under your own brand and collect the amount by direct debit.
8. **Service through to cancellation:** customer queries first reach your team at 1st-level support. Technical cases go to the platform partner's 2nd-level support. This includes tariff changes, add-on options, replacement SIMs, and, eventually, cancellation.

For the customer, the time between step 1 and step 4 matters most. If ID verification is integrated into the order flow, every media break disappears. With an eSIM, the postal step disappears too.

## Who does what in White Label mobile service – you or the platform partner?

In the White Label Reseller model, brand, prices, invoicing, and first-line customer contact sit with you. Network, platform, rating, SIM logistics, number portability, and regulation sit with the platform partner. The table shows the split for newSIM's White Label Reseller.

| Task | You, as White Label Reseller | newSIM, as platform partner |
|---|---|---|
| Brand, marketing, sales | You | – |
| Tariff selection and end-customer prices | You: prices and margin (commercial ownership) | Tariff portfolio with 350+ combinations as the basis |
| Website and order flow | You, your own solution or as a building block | Optional: order flow with integrated online identification |
| Direct-debit mandate | You collect it from the end customer | – |
| End customer's contracting party | – | newSIM, toward the Bundesnetzagentur (customer ownership) |
| SIM cards, eSIM, shipping, returns | – | SIM management, end-customer logistics, letter shop, returns management |
| Activation and number portability | Order comes from your order flow | Activation and porting, end to end |
| Rating and billing system | – | Billing and rating including CDRs, reporting |
| Invoice to the end customer | You, under your own brand | Billing data; invoicing service optional as a managed service |
| Direct-debit collection and receivables management | You; the details are governed by the contract | Platform's collections functions |
| 1st-level support and hotline | You; the hotline runs with you | Optional as a managed service |
| 2nd-level support and technical escalation | – | newSIM |
| Duties toward the Bundesnetzagentur | – | newSIM, as the service provider under the TKG |

Other providers split these tasks differently in some cases. Before signing, ask for each row who's responsible. A managed service is an optional package with which the platform partner takes on tasks like the hotline or invoice dispatch for you.

## How do usage, invoicing, and direct debit come together?

The platform records and rates the usage, you build the invoice from it, and collect the amount via SEPA direct debit. Your revenue hinges on this step, so it's worth a close look.

**What belongs on the invoice:** under Section 62 TKG, an invoice to end users must describe the services specifically. It must name the invoicing provider with a service address — an address where court mail can be delivered. It must also include a customer service number at local or no cost, an email address, and a website. The invoice must also note that the customer can raise objections to individual items.

**What you need for direct debit:** anyone collecting via SEPA direct debit needs a creditor identification number. In Germany, it's issued by the Deutsche Bundesbank. Your bank must also agree to the direct-debit collection. Every mandate receives a mandate reference so the customer can match the collection.

**What you need to plan for:** a customer can reclaim an authorized direct debit within eight weeks without giving a reason (Section 675x BGB). Plan a process for reversed debits: payment reminder, dunning, and collections if necessary.

**When a suspension is permitted:** Section 61 TKG only permits a suspension for payment default once arrears reach at least 100 euros. It must be threatened in writing at least two weeks beforehand. Amounts the customer has disputed in good time and with reason don't count.

Receivables management sits with you in the White Label Reseller model. How reversed debits, dunning, and suspension interact with the platform partner is governed by the contract. Clarify these handoffs in writing before launch. This section is not a substitute for legal advice.

## Customer ownership and commercial ownership: what does the invoice note show?

The invoice note shows who the contracting party is. For newSIM's White Label Reseller, your invoice carries the line "mobile service in the name and for the account of newSIM GmbH" at the bottom. Two terms separate the roles:

- **Customer ownership:** who is the end customer's contracting party and carries the duties toward the Bundesnetzagentur? For the White Label Reseller, that's newSIM.
- **Commercial ownership:** who sets prices, collects the direct-debit mandate, and issues the invoice? For the White Label Reseller, that's entirely you.

Using a fictional utility brand "Stadtfunk" as an example, the invoice looks like this:

| Part of the invoice | What's there (fictional example) | What it shows |
|---|---|---|
| Header | Stadtfunk's logo and address | Your brand |
| Tariff and prices | "Stadtfunk M" tariff with the monthly price Stadtfunk set | Commercial ownership: your prices and your margin |
| Line items | Base fee, options, usage outside the flat rate | Result of rating on the platform |
| Payment | Direct debit with Stadtfunk's creditor ID and mandate reference | Mandate and collection sit with you |
| Contact | Stadtfunk's hotline, email address, and website | 1st-level support with you |
| Footer | "Mobile service in the name and for the account of newSIM GmbH" | Customer ownership: newSIM is the contracting party |

For your customers, the note goes unnoticed. For you, it matters, because the terms and conditions, contract summary, and invoice must all tell the same story. What "in the name and for the account of" means specifically for tax and receivables is governed by the contract with the platform partner. Have your tax advisor check this; this guide is not a substitute for legal or tax advice.

> **From practice:** here's how the path from checkout to invoice runs at newSIM. Online identification is integrated into the order flow, and the eSIM is active within a few minutes of ordering. The checkout guides the customer through five steps — cart, phone number, payment, data, and summary. Number portability, SIM logistics, and billing and rating run on the Telnology® platform. The White Label Reseller collects the direct-debit mandate themselves and issues the invoice with the note "mobile service in the name and for the account of newSIM GmbH." From a signed NDA to commercial launch, newSIM cites 4–6 weeks as an example.

## What building blocks exist for White Label mobile service?

For White Label mobile service, you need at least a brand, checkout, invoice, and hotline. Order flow, website, app, and customer portal can be added from newSIM as ready-made building blocks in your own design, individually or combined.

- **Order flow:** a five-step checkout with express checkout via PayPal and Apple Pay, an eSIM option, and a friend-referral code.
- **Website:** a branded website with a tariff overview, benefits, FAQ, and support area.
- **White-label app:** an app for iOS and Android where customers see data usage and invoices, manage a family SIM, and refer friends.
- **Customer portal:** a web login with no app installation, to manage contract, usage, and options in the browser.
- **API and partner portal:** if you want to connect your own systems, the [newSIM API](/developer/api) offers the same functional scope as the platform, with real-time responses. Without your own IT, you work in the web interface.
- **Brand builder:** an online tool that asks about model, brand, tariffs, and prices in five steps. At the end, you see a draft of your brand on the landing page, invoice, customer portal, and marketing materials, with a revenue calculation. The [brand builder](/markenbaukasten) launches shortly; a waitlist is open.

How to build tariffs and prices for your brand is shown in the guide [Offer your own mobile tariffs](/guides/eigene-handytarife-anbieten). For utilities and fiber providers who want to bundle mobile service, there's the guide [Mobile service for utilities and fiber providers](/guides/mobilfunk-stadtwerke-glasfaser).

**Checklist: what to clarify yourself before launch**

- Have you applied for a creditor identification number and agreed on direct debit with your bank?
- Does your invoice template have all mandatory items under Section 62 TKG, plus the platform partner's note?
- Have you agreed a process for reversed debits, reminders, and suspensions with the platform partner?
- Have you set hotline hours, call scripts, and the escalation path to 2nd-level support?
- Are the contract summary, price list, and terms and conditions matched to your tariffs?
- Does your order flow verify customer data so that number portability doesn't fail on spelling mismatches?
- Have you named people responsible: management, product, IT, and sales?

## What mistakes should you avoid in White Label mobile service?

Most mistakes in White Label mobile service happen at the handoffs between your processes and the platform, not in the network. These six come up often in practice:

- **Pricing without factoring in operating costs:** hotline, invoice dispatch, reversed debits, and dunning cost money. Factor them into your margin. The cost blocks are explained in the guide [MVNO costs in Germany](/guides/mvno-kosten-deutschland).
- **Direct debit without a reversed-debit process:** if you only figure out who sends reminders at the first reversal, you lose time and money.
- **A hotline without an escalation path:** your team needs to know which cases it resolves itself and when to hand off to 2nd level.
- **Unverified customer data during porting:** a typo in the name or a wrong date of birth causes the number portability to fail. The customer gets annoyed at your brand, not the platform partner.
- **Contradictory documents:** if the terms and conditions, contract summary, and invoice name different contracting parties, queries and complaints follow.
- **Too many tariffs at launch:** every tariff needs a price list, contract summary, and explanation in support. Start lean and expand later.

## When does newSIM fit – and when not

newSIM fits if you want to offer White Label mobile service on the Telefónica network with your own prices, without operating the network, platform, and regulatory compliance yourself.

- **Fits** if you want to control prices and margin yourself and bundle mobile service with your own products, for example fiber. That's what the [White Label Reseller](/produkte/white-label-reseller) is for.
- **Fits** if you can take on invoicing, direct debit, and 1st-level support yourself, or want to add parts of it as a managed service.
- **Fits** if you don't want to build the order flow, app, and customer portal yourself, but add them as building blocks in your own design.
- **Doesn't fit** if you don't want to build a team for invoicing, receivables, and the hotline. In that case, the Branded Reseller is the simpler entry point.
- **Doesn't fit** if you want to be your own customers' contracting party yourself. At newSIM, that's only possible as your own MVNO via the White Label MVNE Platform.
- **Doesn't fit** if you need a network other than Telefónica. newSIM has no network of its own.
- **Good to know:** there's no minimum volume. newSIM states terms in a personal conversation.
