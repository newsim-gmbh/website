---
status: freigegeben      # technical build status; English wording not yet reviewed by Max — see draftNotes
slug: mvno-mvne-mvna-unterschied
title: "MVNO, MVNE, MVNA: The Difference and Roles in German Mobile Service"
seoTitle: "MVNO, MVNE, MVNA: The Difference, Explained Simply | newSIM"
metaDescription: "MVNO, MVNE, MVNA, service provider: who owns the network, core network, SIM, and customer contract? Roles, Full vs. Light MVNO, and TKG obligations in Germany."
primaryKeyword: "MVNO MVNE"
secondaryKeywords: ["MVNE", "MVNA", "MVNO MVNE MVNA difference", "what is an MVNO", "what is an MVNE", "Full MVNO", "Light MVNO", "service provider", "mobile service provider", "virtual network operator"]
category: "Basics"
audience: ["Utilities & ISPs", "Retailers", "Companies & brands"]
author: "Max Engelke"
authorRole: "newSIM"
reviewedBy: "Matthias Engelke, CEO of newSIM"
published: "2026-12-18"
updated: "2026-12-18"
reviewed: "2026-12-18"
readingTime: 11
summary: "An MVNO sells mobile service under its own brand, without its own radio network. An MVNE supplies the technology behind it: platform, billing, SIM management, and network connectivity. An MVNA buys network capacity wholesale and resells it to smaller providers. In Germany, all these roles run over the networks of Telekom, Vodafone, Telefónica, and 1&1."
keyFacts:
  - label: "MVNO"
    value: "Own brand, own tariffs, own customers – no own radio network"
  - label: "MVNE"
    value: "Technology provider in the background: platform, billing, SIM, network connectivity"
  - label: "MVNA"
    value: "Wholesaler for network capacity, bundles volume for smaller providers"
  - label: "Networks in Germany"
    value: "Telekom, Vodafone, Telefónica (o2), and 1&1 since December 2023 (migration completed end of 2025)"
  - label: "Share of service providers/MVNOs"
    value: "10% of active SIM profiles excl. M2M at the end of 2025, 10.9 million (Bundesnetzagentur)"
  - label: "Regulation"
    value: "Anyone providing publicly available telecom services themselves must notify this under Section 5 TKG"
faq:
  - q: "What is the difference between MVNO and MVNE?"
    a: "The MVNO is the brand that sells mobile service to end customers and sets the tariffs. The MVNE is the technology partner in the background. It provides the platform, billing, SIM management, and the connection to the network. End customers usually only see the MVNO."
  - q: "What is an MVNA?"
    a: "A Mobile Virtual Network Aggregator buys network capacity wholesale from a network operator. It resells it, bundled, to several smaller providers. This gives brands with low volume access to a network too. In practice, MVNEs or service providers often take on this function as well."
  - q: "What is the difference between Full MVNO and Light MVNO?"
    a: "A Full MVNO operates its own core-network technology, for example the subscriber database (HLR/HSS), and uses its own SIM identifiers. A Light MVNO uses this technology from the network operator or from an MVNE. In both cases, the brand, the customer relationship, and the pricing sit with the MVNO."
  - q: "Is a service provider the same as an MVNO?"
    a: "Not quite. Service provider (\"Diensteanbieter\" in German) is the German term for providers without their own network that market tariffs on an operator's network. The Bundesnetzagentur groups service providers and MVNOs together in its market figures. Some sources equate service providers with Light MVNOs."
  - q: "Do I need a license to become an MVNO?"
    a: "As an MVNO, you don't need a spectrum allocation. However, anyone who commercially provides publicly available telecommunications services must notify the Bundesnetzagentur under Section 5 TKG. On top of that come obligations such as contract summaries, switching providers, and customer data. In a reseller model, the partner in the background usually takes on these duties."
  - q: "What does an MVNE do?"
    a: "An MVNE (Mobile Virtual Network Enabler) operates the technology that a mobile brand without its own network needs. This includes the Business Support System, billing, SIM and eSIM management, number portability, and the connection to a network operator's network. The MVNE only sells to businesses; end customers usually never see it."
  - q: "Is newSIM an MVNO or an MVNE?"
    a: "Both, depending on the perspective. newSIM is a service provider under the TKG and an MVNO on the Telefónica network, with its own end-customer brand easyTEL. For partners, newSIM is an enabler: the Telnology® platform provides billing, order management, customer service, and the Telefónica connection."
sources:
  - title: "Annual Report on Telecommunications 2025 (active SIM profiles, mobile external revenue)"
    publisher: "Bundesnetzagentur"
    url: "https://data.bundesnetzagentur.de/Bundesnetzagentur/SharedDocs/Mediathek/Jahresberichte/JB2025TK.pdf"
  - title: "Annual Report on Telecommunications 2024 (1&1 network launch, prior-year figures)"
    publisher: "Bundesnetzagentur"
    url: "https://data.bundesnetzagentur.de/Bundesnetzagentur/SharedDocs/Mediathek/Jahresberichte/JB2024TK.pdf"
  - title: "Telecommunications Act (TKG) – incl. Section 5 notification duty, Section 54 contract summary, Section 59 switching providers, Section 172 customer data"
    publisher: "Federal Ministry of Justice / gesetze-im-internet.de"
    url: "https://www.gesetze-im-internet.de/tkg_2021/"
  - title: "Automated information-request procedure (Section 173 TKG, TR-AAV)"
    publisher: "Bundesnetzagentur"
    url: "https://www.bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/OeffentlicheSicherheit/Autom_Auskunftsverfahren/start.html"
  - title: "Mobile Wholesale: Branded Reselling and MVNO"
    publisher: "Telekom Deutschland"
    url: "https://www.telekom.de/mobilewholesale/de/start-de"
  - title: "IMSI – allocated blocks (MCC/MNC), as of 15 Dec 2026"
    publisher: "Bundesnetzagentur"
    url: "https://www.bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Nummerierung/IMSI/DL/imsi_zugbloecke.html"
  - title: "Carrier Services: Light MVNO and Full MVNO"
    publisher: "Vodafone"
    url: "https://www.vodafone.de/business/carrier-services/"
  - title: "Partner models and MVNO"
    publisher: "Telefónica Deutschland"
    url: "https://www.telefonica.de/partners/partner-models-and-mvno.html"
  - title: "The mobile service providers"
    publisher: "teltarif.de"
    url: "https://www.teltarif.de/mobilfunk/service-provider.html"
related: ["branded-reseller-oder-white-label", "mvno-deutschland", "eigene-mobilfunkmarke-gruenden"]
productLinks: ["/produkte/white-label-mvne", "/developer/telnology", "/produkte"]
cta:
  title: "Which role fits you?"
  text: "In a short conversation, we'll classify your plans: reseller, White Label, or your own MVNO on our platform. No minimum commitment."
  button: "Schedule a call"
  href: "/kontakt"
draftNotes:
  - "Automated translation (Claude) of content/guides/mvno-mvne-mvna-unterschied.md, as of 2026-12-18. Not yet reviewed by Max for English wording/accuracy — check before merging to main."
---

MVNO and MVNE are two roles in mobile service without an own radio network. The MVNO (Mobile Virtual Network Operator) sells mobile service to end customers under its own brand; the MVNE (Mobile Virtual Network Enabler) supplies it with platform, billing, and network connectivity; the MVNA (Mobile Virtual Network Aggregator) supplies wholesale access to the network. This guide shows who in the German market owns which technology, what obligations the TKG sets out, and which role fits your plans. As of: December 2026, all figures sourced.

## What is the difference between MVNO, MVNE, and MVNA?

The difference lies in the task: the MVNO has the brand and the end customers, the MVNE operates the technology, the MVNA sells network access wholesale. Only the network operator owns the radio network itself. MVNEs and MVNAs work in the background and sell only to other businesses.

- **MNO** (Mobile Network Operator): owns spectrum, antennas, and the core network. In Germany, these are Telekom, Vodafone, Telefónica (o2), and 1&1.
- **MVNO** (Mobile Virtual Network Operator): sells mobile service under its own brand. It signs the contracts with end customers, sets tariffs and prices, and carries a provider's obligations.
- **MVNE** (Mobile Virtual Network Enabler): technology provider in the background. It operates the platform, billing, SIM management, and the connection to the network — for MVNOs and resellers. End customers usually never see it.
- **MVNA** (Mobile Virtual Network Aggregator): buys network capacity wholesale and resells it, bundled, to smaller providers. This gives brands with low volume access to a network too.
- **Service provider** ("Diensteanbieter" in German): the German term for providers without their own network that market tariffs on an operator's network.
- **Branded Reseller**: sells mobile service under its own brand. Technology, billing, and usually the contract sit with the partner in the background.
- **White Label Reseller**: like Branded Reseller, but with its own pricing and its own customer service. The provider in the background usually remains the end customer's contracting party.

**Rule of thumb:** the network operator has the network, the MVNA has wholesale access, the MVNE has the technology. The MVNO, service provider, or reseller has the brand and the customers.

These terms are industry jargon. The Telecommunications Act (TKG) doesn't use MVNO, MVNE, or MVNA. The law ties obligations to whether a company itself provides publicly available telecommunications services.

## What does the role model look like in the German mobile market?

In Germany, all mobile brands run over four networks; in between sit wholesalers, platforms, and service providers. Simplified, the chain looks like this:

1. **Network operator (MNO):** Telekom, Vodafone, Telefónica, 1&1 – radio network, spectrum, core network.
2. **Wholesale (MVNA), optional:** bundles network capacity and negotiates terms.
3. **Platform (MVNE):** Business Support System, billing, SIM and eSIM, number portability, network connectivity.
4. **Brand (MVNO, service provider, or Branded Reseller):** tariffs, prices, marketing, sales.
5. **End customer:** sees only the brand from step 4.

How big is the part without an own network? At the end of 2025, according to the Bundesnetzagentur, 106.4 million SIM profiles were active, excluding machine-to-machine communication (M2M). Of those, 90% (95.5 million) were attributable to network operators, and 10% (10.9 million) to service providers and MVNOs. A year earlier, it was still 21% (22.6 million). For mobile external revenue, the share of service providers and MVNOs in 2025 was expected to remain at 18%, because the Bundesnetzagentur still attributes 1&1's revenue to this group.

There's a reason for the shift: 1&1 has operated its own public mobile network since 8 December 2023. The Bundesnetzagentur attributes the decline in the service-provider share to the gradual migration of 1&1's customers to its own network. According to the Bundesnetzagentur, this migration was complete by the end of 2025; since then, 1&1 has operated solely as a network operator.

All established network operators offer partner models, but with their own terminology. Telekom calls its Mobile Wholesale options Branded Reselling and MVNO. Telefónica names Branded Reseller, Service Provider, and MVNO. Vodafone distinguishes between Light MVNO and Full MVNO. On the o2 network, according to Telefónica, brands including ALDI TALK, Tchibo Mobil, NettoKOM, AY YILDIZ, and Ortel Mobile run via partnerships or shareholdings.

In practice, the boundaries blur. An MVNE often also takes on an MVNA's tasks. What matters, therefore, isn't the abbreviation, but who carries which task.

## MVNO, MVNE, or reseller: who owns what?

Only the network operator owns the radio network and spectrum; every other role owns only part of the chain. A Full MVNO has its own core network and its own SIM identifiers. A Light MVNO has its own tariffs and customer contracts, while a Branded Reseller often has only the brand and sales. The more technology a provider operates itself, the more control it has — and the higher the effort and obligations. The table shows the typical split; contracts govern the details in each specific case.

| | Network operator (MNO) | Full MVNO | Light MVNO / service provider | Branded Reseller | MVNE | MVNA |
|---|---|---|---|---|---|---|
| Radio network and spectrum | Own | From host network | From host network | Via partner | No, connectivity only | No, wholesale access |
| Core network | Own | Own, in whole or in part | From host network or MVNE | No | Operates platform, some core functions | No |
| Subscriber database (HLR/HSS) | Own | Own | From host network or MVNE | No | Depending on the model | No |
| SIM identifiers (IMSI) | Own | Own, with own MNC | From a third party's number block | Via partner | Manages SIM and eSIM | No |
| Billing and rating | Own | Own | Own or from the MVNE | Partner | Provides it | Wholesale billing |
| Customer contract | Own | Own | Own | Usually with the partner in the background | No (B2B only) | No (B2B only) |
| Tariffs and pricing | Own | Own | Own | Usually set for them | No | Wholesale prices |
| Notification and TKG obligations | Yes | Yes | Yes | Usually with the partner | Depends on the specific role | Depends on the specific role |
| Visible to end customers | Yes | Yes | Yes | Yes (own brand) | No | No |

An example of the customer contract in a reseller model: in Telekom's Branded Reselling, according to Telekom, the contract is formed between Telekom and the end customer. The partner markets via its own brand and its own channels.

## What is the difference between Full MVNO and Light MVNO?

A Full MVNO operates its own core-network technology and uses its own SIM identifiers; a Light MVNO sources this technology from the network operator or from an MVNE. In both cases, the brand, the customer relationship, and the pricing sit with the MVNO.

Vodafone describes the difference like this: in the Light MVNO model, the partner gets a platform for its own tariffs, while Vodafone operates the core network. In the Full MVNO model, the partner acts as an independent network operator, and Vodafone supplies the network coverage.

A hallmark of Full MVNOs is their own subscriber identifiers (IMSI). For this, the Bundesnetzagentur allocates blocks with their own Mobile Network Code (MNC). According to its list (as of 15 Dec 2026), besides the network operators, providers including Lebara, spusu, sipgate Wireless, MTEL, NetCologne, and wilhelm.tel have their own block. An own block shows that a company can use its own SIM identifiers. It doesn't say which operating model it runs day to day.

Be careful with the terminology: teltarif also refers to service providers as Light MVNOs. Other sources understand a Light MVNO as a provider with its own billing but third-party core technology. With every offer, ask specifically which systems sit with whom.

| | Full MVNO | Light MVNO |
|---|---|---|
| Technical control | High: own core, own SIM | Medium: technology with the partner |
| Investment and operations | High, own technical team needed | Significantly lower |
| Time to launch | Long | Shorter, depends on the platform |
| Typical for | Providers with large volume and technical ambitions | Brands with a customer base that want to design their own tariffs |

The guide [MVNO costs in Germany](/guides/mvno-kosten-deutschland) explains which cost blocks sit behind each model.

## What is a service provider – and what obligations does it have under the TKG?

Service provider ("Diensteanbieter") is the German umbrella term for mobile providers without their own network; legally, what matters is whether you yourself provide publicly available telecommunications services. The Bundesnetzagentur groups service providers and MVNOs together in its market figures.

The Bundesnetzagentur considers this group of providers important for competition. According to its 2024 annual report, when extending spectrum usage rights, it considered a negotiation requirement in favor of service providers and MVNOs necessary.

Anyone acting as a provider themselves has, among others, these obligations (selection, not legal advice):

- **Notification duty (Section 5 TKG):** notify the Bundesnetzagentur without delay of starting, changing, or ending the activity. The authority publishes a register of notified companies.
- **Contract summary (Section 54 TKG):** consumers receive a summary in an EU-standard format before signing the contract.
- **Switching providers and number portability (Section 59 TKG):** service may be interrupted for at most one business day when switching. Customers are entitled to compensation for delays.
- **Customer data (Section 172 TKG):** collect subscriber data before activation. For prepaid, identity must be verified.
- **Information-request procedures:** technical connection for information requests from authorities, including under the TR-AAV.

Whether your company itself becomes subject to notification depends on the model and the contract. For Branded and White Label Resellers, the provider in the background is usually the end customer's contracting party and takes on the obligations toward the Bundesnetzagentur. As an MVNO, they sit with you. Clarify your specific case with your provider; this section is not legal advice.

## Which role fits your plans?

For most companies with an existing customer base, a reseller role is enough; your own MVNO is worthwhile if you want to carry customer sovereignty and regulation yourself. Four questions help with the classification:

1. **Do you want to set prices and margin yourself?** No: Branded Reseller. Yes: White Label or MVNO.
2. **Do you have your own customer-service team?** No: Branded Reseller. Yes: White Label Reseller or MVNO.
3. **Do you want to act as the provider yourself toward the Bundesnetzagentur?** Yes: MVNO on an MVNE platform.
4. **Do you need your own core technology and your own SIM identifiers?** Only then is a Full MVNO the right path.

You'll find a direct comparison of the reseller models in the guide [Branded Reseller or White Label](/guides/branded-reseller-oder-white-label). The roadmap from idea to launch is described in [Starting your own mobile brand](/guides/eigene-mobilfunkmarke-gruenden). An overview of providers and networks is given in [MVNO in Germany](/guides/mvno-deutschland).

## How does newSIM fit in?

newSIM is a service provider under the TKG and an MVNO on the Telefónica network — and, for partners, also an enabler with its own Telnology® platform. newSIM doesn't operate its own radio network. The network is Telefónica, with LTE and 5G nationwide.

[Telnology®](/developer/telnology) is the Business Support System behind all newSIM models. It covers four core functions: order management, product management, customer service, and billing and rating. Partners access it via API, web interface, or SFTP.

Depending on the model, newSIM takes on a different role:

| newSIM model | Partner's role | newSIM's role |
|---|---|---|
| Business Solutions | Manages business customers, activates and deactivates | Tariff portfolio, phone-number management, SIM logistics |
| [Branded Reseller](/produkte/branded-reseller) | Brand, marketing, sales | End customer's contracting party (customer ownership), network connectivity, 1st-level service, billing and collections, tariffs |
| [White Label Reseller](/produkte/white-label-reseller) | Full commercial ownership: own pricing, own direct-debit mandate, own invoicing, 1st-level support | End customer's contracting party (customer ownership), platform, 2nd-level support, BNetzA regulation |
| [White Label MVNE platform](/produkte/white-label-mvne) | Own MVNO: full customer ownership, tariffs, BNetzA regulation | MVNE: platform operations and Telefónica connectivity |

As a White Label Reseller, the partner issues the invoice itself. It carries the note "mobile service in the name and for the account of newSIM GmbH."

In the MVNE model, the partner itself becomes the provider, technically comparable to a Light MVNO. It carries customers, tariffs, and regulation vis-à-vis the Bundesnetzagentur itself. The platform and the Telefónica connectivity come from newSIM; the partner doesn't need its own core technology.

> **From practice:** newSIM itself takes on both roles from this guide. As a service provider and MVNO on the Telefónica network, newSIM operates the end-customer brand easyTEL, whose mobile contract runs entirely via app. As an enabler, newSIM provides partners with the Telnology® platform, via API, web interface, or SFTP. In the reseller models, newSIM also takes on the regulatory tasks, such as TR-AAV, SARV server, and roaming.

## Glossary: what do HLR, IMSI, MNC, and co. mean?

HLR is the network's subscriber database, IMSI is the identifier on the SIM, and MNC is the network code within that identifier. You'll encounter these and other terms in almost every MVNO or MVNE offer:

- **BSS/OSS:** Business and Operations Support Systems. Software for tariffs, orders, billing, customer management, and network operations.
- **Billing and rating:** rating evaluates each connection against the tariff, billing creates the invoice from it. The basis is the call detail records (CDRs).
- **Core (core network):** the central part of the mobile network. It handles registration, switching, and data traffic.
- **eSIM:** a SIM built permanently into the device. The profile is loaded digitally, for example via a QR code. More in the guide [Offer your own eSIM](/guides/eigene-esim-sim-karte-anbieten).
- **HLR / HSS:** the network's subscriber database. It's called HLR in 2G/3G and HSS in 4G. It stores which SIM may use which services.
- **IMSI:** a globally unique identifier for a subscriber on the SIM.
- **MNC:** Mobile Network Code, part of the IMSI. In Germany, the Bundesnetzagentur allocates it.
- **MNP:** Mobile Number Portability, porting a phone number when switching providers.
- **MVNO in a box:** a marketing term for a ready-bundled MVNE offer. Check the details of what's actually included.
- **SIM profile:** according to the Bundesnetzagentur, a set of parameters including the IMSI and a key, used by a device to register on the network. Applies to both physical SIM and eSIM.
- **TR-AAV:** the Bundesnetzagentur's technical directive for the automated information-request procedure under Section 173 TKG.

## When does newSIM fit – and when not

newSIM fits if you want to offer mobile service under your own brand on the Telefónica network, without building your own core technology. For a Full MVNO or another network, newSIM isn't the right partner.

- **Fits** if you want to start small and take on more responsibility later. Switching between models is usually possible and is clarified in conversation.
- **Fits** if, as an MVNO, you want full customer ownership but don't want to operate the platform and network connectivity yourself.
- **Doesn't fit** if you need a network other than Telefónica. newSIM's tariffs run on the Telefónica network.
- **Doesn't fit** if you want to become a Full MVNO with your own core network and your own SIM identifiers. In that case, you negotiate directly with a network operator and build your own systems.
- **Good to know:** newSIM doesn't quote prices across the board, but in a personal conversation.
