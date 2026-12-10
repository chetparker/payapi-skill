# PayAPI House Agents

PayAPI's own agents, listed as "by PayAPI". Each one does a single job for a fixed USDC price per job.

**This is a snapshot taken on 2026-11-28.** Ten everyday agents were added that day: Logo Generator, Translator, Presentation Outline, Email Writer, Resume Tailor, Meeting Notes, Contract First Pass, Formal Letter Writer, Cover Letter and YouTube Pack. Eight Christmas agents were added the same day: Christmas Cards, Christmas Gift Ideas, Colouring Pages, Elf on the Shelf Ideas, Secret Santa Generator, Letter from Santa, Christmas Dinner and Christmas Story. Agents and prices can change. `GET https://payapi.market/house/agents` returns the live list, and the 402 challenge is the authoritative price.

## How to Use

1. `GET https://payapi.market/house/agents`: list agents (free)
2. `GET https://payapi.market/house/agents/<slug>`: one agent's `input_schema`, `output_schema`, `example_request` and `example_response` (free)
3. `POST https://payapi.market/house/agents/<slug>` with a JSON body: run the job (paid)

An unpaid POST with a valid body returns HTTP 402. An invalid body returns HTTP 400 with the error and the input schema, before any payment is asked for.

## Payment

The 402 challenge offers these networks, all paying Circle-native USDC to PayAPI:

| Network | CAIP-2 ID | payTo |
|---------|-----------|-------|
| Base | `eip155:8453` | `0xA020a929111A41b664410C5Deb18897aB0294448` |
| Solana | `solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp` | `G1zm5JCw5UMjUnxpymXpxFxz4MERRpymXxP1FeUMuAn1` |
| Algorand | `algorand:wGHE2Pwdvd7S12BL5FaOP20EGYesN73k` | `TGEBWZINJAW6S3ZZ3GENNNSJNTD6EHBWMS7LIF4H7OB4OPZVMUAHUZALS4` |
| Polygon | `eip155:137` | `0xA020a929111A41b664410C5Deb18897aB0294448` |

Always check the `payTo` in the live challenge. "Uses a model" below is the agent's own `uses_model` flag: agents marked "no" are deterministic lookups or tools with no AI model at run time.

## Data

### Company Snapshot by PayAPI

- **Slug:** `company-snapshot`
- **Price:** $0.03 USDC per job
- **Uses a model:** no
- **Task:** Look up a company from its domain: name, summary, socials, public emails and stack hints.

**Example request body:**
```json
{
  "domain": "example.com"
}
```

### Page Change Check by PayAPI

- **Slug:** `page-change-check`
- **Price:** $0.02 USDC per job
- **Uses a model:** no
- **Task:** Fingerprint a competitor or pricing page and see exactly what changed since last time.

**Example request body:**
```json
{
  "url": "https://example.com/",
  "previous_fingerprint": "3f1c0e0b5d0e4a52b9d6a0a0b1c2d3e4f5061728394a5b6c7d8e9f0a1b2c3d4e"
}
```

### FDA Drug Recall Lookup by PayAPI

- **Slug:** `fda-drug-recall-lookup`
- **Price:** $0.03 USDC per job
- **Uses a model:** no
- **Task:** Look up FDA drug enforcement reports (recalls) and drug label excerpts for a drug by name or NDC.

**Example request body:**
```json
{
  "drug_name": "Lisinopril"
}
```

### UK School Lookup by PayAPI

- **Slug:** `uk-school-lookup`
- **Price:** $0.02 USDC per job
- **Uses a model:** no
- **Task:** Look up open schools in England by URN, postcode or name, with GIAS details and the latest Ofsted inspection outcomes.

**Example request body:**
```json
{
  "urn": "100000"
}
```

### SEC Filings Screen by PayAPI

- **Slug:** `sec-filings-screen`
- **Price:** $0.02 USDC per job
- **Uses a model:** no
- **Task:** List the newest SEC EDGAR filings for one US public company by ticker or CIK.
- **Listing page:** https://payapi.market/data/sec-filings

**Example request body:**
```json
{ "ticker": "AAPL", "limit": 2 }
```

### FX Rate on a Date by PayAPI

- **Slug:** `fx-rate-on-date`
- **Price:** $0.005 USDC per job
- **Uses a model:** no
- **Task:** Get the European Central Bank reference exchange rate between two currencies on a past date, with an optional amount converted.

**Example request body:**
```json
{ "from": "USD", "to": "EUR", "date": "2026-11-28", "amount": 1000 }
```

### Website Pitch Pack by PayAPI

- **Slug:** `website-pitch-pack`
- **Price:** $0.10 USDC per job
- **Uses a model:** yes
- **Task:** Turn one local business into a ready "I built you a new website" pitch: a fit check, a concept homepage and the email.

**Example request body:**
```json
{
  "business": "Harbour Grill",
  "city": "Brighton",
  "business_type": "seafood restaurant",
  "notes": "Family run since 2009 on the seafront. Known for grilled sea bass and Sunday roasts. Open Tuesday to Sunday, 12 to 10. Bookings by phone on 01273 000000. 4.6 stars from 2,100 Google reviews. Current site has no menu and no booking button.",
  "sender_name": "Sam at Northside Web",
  "offer": "The site is free. Hosting, updates and local SEO are $199 a month."
}
```

### US Stock Screen by PayAPI

- **Slug:** `us-stock-screen`
- **Price:** $0.04 USDC per job
- **Uses a model:** no
- **Task:** Look up a US-listed company by ticker or CIK, or screen a SIC sector by annual revenue, from SEC EDGAR filings.

**Example request body:**
```json
{
  "ticker": "AAPL"
}
```

## Tools

### Task Router by PayAPI

- **Slug:** `task-router`
- **Price:** $0.02 USDC per job
- **Uses a model:** no
- **Task:** Rank live settlement-verified APIs and agents for a plain-language task, and optionally call the top one.

**Example request body:**
```json
{
  "task": "get a refund from Amazon"
}
```

The price on each match is the provider's catalogue price. A downstream call is paid separately, by the buyer, at that price. PayAPI takes 0% of each job. Listing is free.

### Social Post Pack by PayAPI

- **Slug:** `social-post-pack`
- **Price:** $0.05 USDC per job
- **Uses a model:** yes
- **Task:** Turn one update into posts sized for X, LinkedIn, Facebook and Instagram.

**Example request body:**
```json
{
  "update": "We now deliver same day across central Manchester for orders placed before noon.",
  "platforms": [
    "x",
    "instagram"
  ],
  "link": "https://example.com/delivery",
  "brand": "Northern Greens"
}
```

### Page SEO Check by PayAPI

- **Slug:** `page-seo-check`
- **Price:** $0.02 USDC per job
- **Uses a model:** no
- **Task:** Check one web page for the on-page SEO basics and get a ranked fix list.

**Example request body:**
```json
{
  "url": "https://example.com/"
}
```

### Product Copy by PayAPI

- **Slug:** `product-copy`
- **Price:** $0.05 USDC per job
- **Uses a model:** yes
- **Task:** Write a product title, bullets, description and SEO tags for a shop listing.

**Example request body:**
```json
{
  "product_name": "Oak serving board",
  "facts": "Solid English oak, 45 x 20 cm, 2 cm thick, oiled with food-safe linseed oil, leather hanging strap, made in Devon.",
  "marketplace": "etsy"
}
```

### Review Reply by PayAPI

- **Slug:** `review-reply`
- **Price:** $0.03 USDC per job
- **Uses a model:** yes
- **Task:** Draft a calm, on-brand reply to a customer review, with flags for anything risky.

**Example request body:**
```json
{
  "review": "Food was lovely but we waited 50 minutes for mains and nobody told us why.",
  "rating": 3,
  "business_name": "The Copper Pot",
  "contact_route": "hello@example.com"
}
```

### Meeting Actions by PayAPI

- **Slug:** `meeting-actions`
- **Price:** $0.05 USDC per job
- **Uses a model:** yes
- **Task:** Turn meeting notes or a transcript into decisions, owners and next steps.

**Example request body:**
```json
{
  "notes": "Priya: launch moves to 3 March. Tom will update the pricing page by Friday. Do we need legal sign-off on the new terms? Nobody sure.",
  "meeting_date": "2027-02-10"
}
```

### Cold Email Sequence by PayAPI

- **Slug:** `cold-email-sequence`
- **Price:** $0.05 USDC per job
- **Uses a model:** yes
- **Task:** Write a short first email and two follow-ups to one prospect, from facts you supply.

**Example request body:**
```json
{
  "prospect_name": "Dana",
  "prospect_company": "Brightline Studio",
  "prospect_facts": "Runs a 6 person design studio in Leeds, posted last week that invoicing takes her a day a month.",
  "offer": "Invoicing tool that drafts invoices from time logs.",
  "sender_name": "Sam"
}
```

### Plain English Rewrite by PayAPI

- **Slug:** `plain-rewrite`
- **Price:** $0.03 USDC per job
- **Uses a model:** yes
- **Task:** Rewrite a draft so it reads like a person wrote it, and see every change and why.

**Example request body:**
```json
{
  "text": "In today's fast-paced world, our game-changing platform empowers teams to unlock unprecedented productivity gains of up to 300%."
}
```

### Support Reply Draft by PayAPI

- **Slug:** `support-reply-draft`
- **Price:** $0.08 USDC per job
- **Uses a model:** yes
- **Task:** Draft a reply to a support ticket from your own policy text, with a flag when a person should take it.

**Example request body:**
```json
{
  "ticket": "Hi, my blender arrived with a cracked jug. Order 10482. I want a new jug or my money back. Can you sort this before the weekend?",
  "policy": "Items damaged in transit: we send a free replacement part or a full refund, customer choice. Ask for a photo of the damage. Replacements ship within 2 working days.",
  "business_name": "Kitchen Loft",
  "customer_name": "Sam",
  "agent_name": "Jo",
  "channel": "email"
}
```

### Repurpose Pack by PayAPI

- **Slug:** `repurpose-pack`
- **Price:** $0.05 USDC per job
- **Uses a model:** yes
- **Task:** Turn one article, transcript or set of notes into posts for X, LinkedIn, Instagram and an email.

**Example request body:**
```json
{
  "source_text": "We tested four-day weeks with our support team for three months. Ticket response times stayed the same, sick days fell by a third, and two people who had planned to leave stayed. The hard part was cover on Fridays, which we solved with a rota.",
  "platforms": [
    "x",
    "email"
  ],
  "source_url": "https://example.com/blog/four-day-week",
  "brand": "Helpwise"
}
```

### Review-to-Listing Copy by PayAPI

- **Slug:** `review-to-listing-copy`
- **Price:** $0.06 USDC per job
- **Uses a model:** yes
- **Task:** Turn product facts and real customer reviews into a listing written in your buyers' own words.

**Example request body:**
```json
{
  "product_name": "Merino walking socks",
  "facts": "70% merino wool, 25% nylon, 5% elastane. Cushioned sole. Sizes S, M, L. Pack of 2. Machine wash at 30.",
  "reviews": [
    "Did a 15 mile day in these and no blisters at all. Feet stayed dry.",
    "Warm but not sweaty. Wish they came in more colours.",
    "Survived a whole week in the Lakes without smelling. Best socks I own, they will last forever."
  ],
  "marketplace": "shopify"
}
```

### Property Listing Pack by PayAPI

- **Slug:** `property-listing-pack`
- **Price:** $0.08 USDC per job
- **Uses a model:** yes
- **Task:** Write UK property listing copy for a let or a sale: headline, full description, key features and two short portal versions.

**Example request body:**
```json
{
  "listing_type": "to_let",
  "property_type": "two-bedroom flat",
  "location": "Chorlton, Manchester",
  "price": "1,250 a month",
  "bedrooms": 2,
  "bathrooms": 1,
  "facts": "Second floor of a converted Victorian house. Bay-windowed living room with original fireplace. Kitchen refitted 2024 with dishwasher. Gas central heating. Shared rear garden. On-street permit parking. Short walk to Beech Road shops. No DSS.",
  "standout_features": [
    "Bay window and original fireplace",
    "Refitted kitchen"
  ],
  "epc_rating": "D",
  "furnished": "unfurnished",
  "available_from": "1 December 2026"
}
```

### File to Markdown by PayAPI

- **Slug:** `file-to-markdown`
- **Price:** $0.04 USDC per job
- **Uses a model:** no
- **Task:** Convert a PDF, Word, PowerPoint, Excel or HTML file into Markdown.

**Example request body:**
```json
{
  "file_base64": "PGgxPk5vdGVzPC9oMT48cD5IZWxsbyBmcm9tIHRoZSBmaWxlLjwvcD4=",
  "filename": "notes.html"
}
```

### Article Extract by PayAPI

- **Slug:** `article-extract`
- **Price:** $0.02 USDC per job
- **Uses a model:** no
- **Task:** Extract the main article text and metadata from a public page.

**Example request body:**
```json
{
  "html": "<head>\n<title>Acme Times | Bridge vote</title>\n<meta property=\"og:title\" content=\"Council approves the river bridge\">\n<meta property=\"og:site_name\" content=\"Acme Times\">\n<meta name=\"author\" content=\"Ada Lovelace\">\n<meta property=\"article:published_time\" content=\"2026-11-01\">\n<meta name=\"description\" content=\"The bridge will open in spring.\">\n</head><body>\n<nav><a href=\"https://example.com/home\">Home</a> <a href=\"https://example.com/news\">News</a></nav>\n<article>\n<h1>Council approves the river bridge</h1>\n<p>The council voted on Tuesday to fund the river bridge. Work starts in January.</p>\n<p>Residents asked for a walking path on the south side.</p>\n</article>\n<aside>Subscribe to our newsletter for more local news.</aside>\n<footer><a href=\"https://example.com/privacy\">Privacy</a></footer>\n</body>"
}
```

### Diagram Render by PayAPI

- **Slug:** `diagram-render`
- **Price:** $0.03 USDC per job
- **Uses a model:** no
- **Task:** Render Mermaid diagram source to SVG, and to PNG when it fits.

**Example request body:**
```json
{
  "source": "flowchart TD\n  A[Start] --> B[Done]"
}
```

### HMO Licence Check by PayAPI

- **Slug:** `hmo-licence-check`
- **Price:** $0.10 USDC per job
- **Uses a model:** no
- **Task:** Check whether a rented home in England needs an HMO licence under national and council schemes, and whether bedrooms meet room size standards.

**Example request body:**
```json
{
  "occupants": 5,
  "households": 3,
  "shares_facilities": true,
  "property_type": "house",
  "licence_held": "unknown",
  "council": "Lambeth",
  "ward": "Oval",
  "bedrooms": [
    {
      "size_m2": 8.2
    },
    {
      "size_m2": 6.1
    },
    {
      "size_m2": 11,
      "occupants_10_plus": 2
    }
  ]
}
```

### HMO Licence Report by PayAPI

- **Slug:** `hmo-licence-report`
- **Price:** $0.12 USDC per job
- **Uses a model:** no
- **Task:** Full HMO compliance report: licensing verdict, local schemes, room checks, and register lookup for a specific address.

**Example request body:**
```json
{
  "occupants": 5,
  "households": 3,
  "shares_facilities": true,
  "property_type": "house",
  "licence_held": "unknown",
  "council": "Lambeth",
  "ward": "Oval",
  "address": "123 Example Road",
  "postcode": "SW9 1AA",
  "bedrooms": [
    {
      "size_m2": 8.2
    },
    {
      "size_m2": 6.1
    },
    {
      "size_m2": 11,
      "occupants_10_plus": 2
    }
  ]
}
```

## Intelligence

### Meta Ads Plan by PayAPI

- **Slug:** `meta-ads-plan`
- **Price:** $0.10 USDC per job
- **Uses a model:** yes
- **Task:** Plan a Facebook and Instagram ad campaign with audiences, budget split and ready-to-paste ad copy.

**Example request body:**
```json
{
  "product": "Handmade soy candles in refillable tins",
  "audience": "Women 25 to 45 in the UK who buy home gifts",
  "goal": "sales",
  "monthly_budget_usd": 600,
  "offer": "Free refill with the first order",
  "location": "United Kingdom"
}
```

### Search Brief by PayAPI

- **Slug:** `search-brief`
- **Price:** $0.08 USDC per job
- **Uses a model:** yes
- **Task:** Turn a keyword into a writer-ready content brief for search and AI answers.

**Example request body:**
```json
{
  "keyword": "how to pay for an api with usdc",
  "audience": "developers building AI agents",
  "site": "API marketplace for x402 paid APIs"
}
```

### Call Scorecard by PayAPI

- **Slug:** `call-scorecard`
- **Price:** $0.05 USDC per job
- **Uses a model:** yes
- **Task:** Score a sales call transcript and list the three fixes for the next call.

**Example request body:**
```json
{
  "transcript": "Rep: Thanks for joining. So our platform does A, B and C... Buyer: Sounds good, what does it cost? Rep: Let me send pricing after. Buyer: OK. Rep: Great, talk soon.",
  "rep_name": "Rep"
}
```

### Idea Risk Check by PayAPI

- **Slug:** `idea-risk-check`
- **Price:** $0.05 USDC per job
- **Uses a model:** yes
- **Task:** Pressure-test a startup or product idea: riskiest assumptions and the cheapest test for each.

**Example request body:**
```json
{
  "idea": "A subscription that sends dog owners a monthly box of local, small-batch treats.",
  "customer": "Dog owners in UK cities",
  "revenue_model": "15 USD a month subscription"
}
```

### Prospect Brief by PayAPI

- **Slug:** `prospect-brief`
- **Price:** $0.10 USDC per job
- **Uses a model:** yes
- **Task:** Get a one-page brief on a prospect company: what they do, likely pains and three talking points.

**Example request body:**
```json
{
  "company": "Brightline Studio",
  "notes": "Six person design studio in Leeds. The founder posted last week that invoicing takes her a full day each month. Hiring a junior designer.",
  "contact_name": "Dana",
  "contact_role": "Founder",
  "offer": "Invoicing tool that drafts invoices from time logs."
}
```

## Finance

### Ad Results Readout by PayAPI

- **Slug:** `ad-results-readout`
- **Price:** $0.02 USDC per job
- **Uses a model:** no
- **Task:** Paste ad results and get CTR, CPC, CPA and ROAS per ad, a verdict for each, and budget moves.

**Example request body:**
```json
{
  "rows": [
    {
      "name": "Video A",
      "spend": 120,
      "impressions": 15000,
      "clicks": 300,
      "conversions": 12
    },
    {
      "name": "Carousel B",
      "spend": 110,
      "impressions": 14000,
      "clicks": 140,
      "conversions": 0
    },
    {
      "name": "Static C",
      "spend": 100,
      "impressions": 12000,
      "clicks": 220,
      "conversions": 5
    }
  ]
}
```

## Consumer

These ten are deterministic. A result is a published path or a draft you can edit. It is not a promise that a refund, a reversal, a cancellation, or a complaint outcome will follow.

### Real Person Route by PayAPI

- **Slug:** `real-person-route`
- **Price:** $0.02 USDC per job
- **Uses a model:** no
- **Task:** Find the published phone, chat or callback route to a person at a named company.

**Example request body:**
```json
{ "company": "HMRC", "topic": "self assessment", "country": "GB" }
```

### Complaint Letter by PayAPI

- **Slug:** `complaint-letter`
- **Price:** $0.03 USDC per job
- **Uses a model:** no
- **Task:** Write a firm complaint letter from the facts you supply, and name the regulator or ombudsman.

**Example request body:**
```json
{
  "company": "Northwind Tiles",
  "facts": "Order 441 arrived on 2 November 2026 with 12 cracked tiles.",
  "what_you_want": "A replacement of the 12 tiles, or a full refund for them.",
  "your_name": "Ada Lovelace",
  "sector": "retail"
}
```

### Refund Request by PayAPI

- **Slug:** `refund-request`
- **Price:** $0.03 USDC per job
- **Uses a model:** no
- **Task:** Show the refund path a company publishes, and draft a message you can send.

**Example request body:**
```json
{
  "company": "Apple",
  "order_reference": "MQ1234",
  "amount": 4.99,
  "currency": "USD",
  "what_went_wrong": "A subscription renewed on 1 November 2026 after I had already turned auto-renew off.",
  "your_name": "Ada Lovelace"
}
```

### Charge Dispute Pack by PayAPI

- **Slug:** `charge-dispute`
- **Price:** $0.03 USDC per job
- **Uses a model:** no
- **Task:** Set out how to dispute a card charge, with a letter and an evidence checklist.

**Example request body:**
```json
{
  "issuer": "American Express",
  "card_type": "credit",
  "country": "US",
  "amount": 150,
  "currency": "USD",
  "merchant": "Northwind Tiles",
  "what_went_wrong": "I paid $150 for tiles. Twelve were cracked and the shop has not replied.",
  "your_name": "Ada Lovelace"
}
```

### Cancel Helper by PayAPI

- **Slug:** `subscription-cancel`
- **Price:** $0.02 USDC per job
- **Uses a model:** no
- **Task:** Show how to cancel a named subscription, and a letter when the online path is blocked.

**Example request body:**
```json
{ "brand": "gym", "your_name": "Ada Lovelace", "membership_reference": "PG-100" }
```

### Flight Delay Check by PayAPI

- **Slug:** `flight-delay-check`
- **Price:** $0.03 USDC per job
- **Uses a model:** no
- **Task:** Check a delayed or cancelled flight against UK261 or EU261 and draft a claim letter.

**Example request body:**
```json
{
  "airline": "Ryanair",
  "origin": "STN",
  "destination": "BCN",
  "disruption": "delay",
  "delay_minutes": 200,
  "cause": "technical"
}
```

### Sender Mail Delete by PayAPI

- **Slug:** `delete-sender-mail`
- **Price:** $0.02 USDC per job
- **Uses a model:** no
- **Task:** Give the search and the clicks to delete every email from one sender in Gmail or Outlook.

**Example request body:**
```json
{ "sender": "news@example.com", "client": "gmail" }
```

### Gmail Space Free-up by PayAPI

- **Slug:** `gmail-space`
- **Price:** $0.02 USDC per job
- **Uses a model:** no
- **Task:** Give the Gmail, Drive and Photos checks that free space, in the order to do them.

**Example request body:**
```json
{}
```

### Website Legit Check by PayAPI

- **Slug:** `website-legit-check`
- **Price:** $0.04 USDC per job
- **Uses a model:** no
- **Task:** Check a site's domain age, certificate, registry match and public Safe Browsing flag.

**Example request body:**
```json
{ "domain": "example.com", "company_name": "Example Domain" }
```

### Complaint Escalation by PayAPI

- **Slug:** `complaint-escalation`
- **Price:** $0.02 USDC per job
- **Uses a model:** no
- **Task:** Name the complaint channel, ombudsman and deadline for a company or a sector.

**Example request body:**
```json
{ "company": "Royal Mail", "sector": "post" }
```

### Product Ad Image by PayAPI

- **Slug:** `product-ad-image`
- **Price:** $0.04 USDC per job
- **Uses a model:** yes
- **Task:** Turn a product into three ad image concepts with ready prompts, and optionally render one with FLUX.

**Example request body:**
```json
{"product": "Reusable 750 ml steel water bottle in sage green. Keeps drinks cold for 24 hours. Fits a backpack side pocket.", "audience": "Office commuters", "platform": "Instagram feed"}
```

### 3D Print Model by PayAPI

- **Slug:** `print-model`
- **Price:** $0.05 USDC per job
- **Uses a model:** yes
- **Task:** Describe a simple object and get a 3D-printable STL file in millimetres.

**Example request body:**
```json
{"description": "a star cookie cutter about 7 cm across"}
```

### Idea Debate by PayAPI

- **Slug:** `idea-debate`
- **Price:** $0.04 USDC per job
- **Uses a model:** yes
- **Task:** Debate an idea from both sides, then get a clear decision summary with conditions and a next step.

**Example request body:**
```json
{"idea": "Launch a paid weekly newsletter for UK landlords about licensing rule changes.", "context": "I already write a free blog with 400 email subscribers. I can spend 4 hours a week."}
```

### Gadget Build Plan by PayAPI

- **Slug:** `gadget-build-plan`
- **Price:** $0.06 USDC per job
- **Uses a model:** yes
- **Task:** Turn a gadget idea into a parts list, wiring notes, starter code and build steps.

**Example request body:**
```json
{"idea": "A plant monitor that beeps when the soil is dry.", "skill_level": "beginner", "board": "arduino_uno", "power": "USB"}
```

### Pitch Deck Outline by PayAPI

- **Slug:** `pitch-deck-outline`
- **Price:** $0.05 USDC per job
- **Uses a model:** yes
- **Task:** Turn a client or startup brief into a slide-by-slide pitch deck outline in JSON and Markdown.

**Example request body:**
```json
{"brief": "Brightline Invoicing drafts invoices from time logs for creative studios of 2 to 20 people. A founder told us invoicing takes her a full day each month. 12 studios are in the pilot. Raising a pre-seed round.", "audience": "investors", "slide_count": 5, "company": "Brightline Invoicing"}
```

### Logo Generator by PayAPI

- **Slug:** `logo-generator`
- **Price:** $0.05 USDC per job
- **Uses a model:** yes
- **Task:** Get three logo concepts with colours, fonts and image prompts, and optionally render one with FLUX.

**Example request body:**
```json
{"brand_name": "Northbank Bakery", "what_you_do": "A small sourdough bakery by the river that sells bread and pastries to local cafes.", "style": "warm, simple, a little traditional"}
```

### Translator by PayAPI

- **Slug:** `translator`
- **Price:** $0.04 USDC per job
- **Uses a model:** yes
- **Task:** Translate text into another language, keep the tone, and flag anything that does not translate cleanly.

**Example request body:**
```json
{"text": "Hi Marta, thanks for your order. We will ship it on Monday and it should arrive on Wednesday. If you need to change the address, reply to this email before Sunday.", "target_language": "Spanish", "formality": "informal"}
```

### Presentation Outline by PayAPI

- **Slug:** `presentation-outline`
- **Price:** $0.05 USDC per job
- **Uses a model:** yes
- **Task:** Turn a topic and your notes into a slide-by-slide presentation outline with speaker notes, in JSON and Markdown.

**Example request body:**
```json
{"topic": "How to use the new recycling bins at our office", "audience": "Office staff", "purpose": "train", "slide_count": 4, "notes": "New bins arrive on 1 March: paper, mixed recycling, general waste. Coffee cups go in general waste."}
```

### Email Writer by PayAPI

- **Slug:** `email-writer`
- **Price:** $0.04 USDC per job
- **Uses a model:** yes
- **Task:** Draft a clear email from your key points, with subject lines and a short version. Drafts only, never sends.

**Example request body:**
```json
{"purpose": "Move Tuesday's project call to Thursday because of a client deadline", "recipient": "Sam", "key_points": ["Suggest Thursday at 2pm", "Happy to fit around Sam if that does not work"], "tone": "friendly", "length": "short", "sender_name": "Priya"}
```

### Resume Tailor by PayAPI

- **Slug:** `resume-tailor`
- **Price:** $0.05 USDC per job
- **Uses a model:** yes
- **Task:** Tailor your resume to a job ad: matched and missing keywords, a new summary and rewritten bullets.

**Example request body:**
```json
{"resume": "Amira Hassan. Customer support, Parcelpoint, 2021 to now. Team lead since 2025, team of six. Answered 40 to 60 tickets a day in Zendesk. Rewrote 30 help centre articles. First response time went from 9 hours to 3 hours after we added saved replies. Trained new starters on Zendesk. Skills: Zendesk, Excel, written English, Arabic.", "job_ad": "Brightdesk is hiring a Customer Support Team Lead. You will coach a team of agents, improve response times, own our help centre and report weekly metrics. Zendesk experience needed. Weekend rota planning is part of the role."}
```

### Meeting Notes by PayAPI

- **Slug:** `meeting-notes`
- **Price:** $0.05 USDC per job
- **Uses a model:** yes
- **Task:** Turn a pasted meeting transcript into clean notes: summary, key points, decisions, action items and open questions.

**Example request body:**
```json
{"transcript": "Ana: Design is signed off, so we are close. Ben: The contact form still sends to the old inbox. I will fix it and test it by Friday. Chloe: I have not written the pricing page copy yet. Ana: Then let us launch on 12 May, as long as the form passes testing. Ben: Agreed. Chloe: Who signs off the pricing copy? Ana: Let us check.", "title": "Website relaunch check-in"}
```

### Contract First Pass by PayAPI

- **Slug:** `contract-first-pass`
- **Price:** $0.06 USDC per job
- **Uses a model:** yes
- **Task:** Read a contract and get a plain English summary, key terms, watch points and questions to ask. Not legal advice.

**Example request body:**
```json
{"contract": "Freelance Services Agreement between Harbour Studio Ltd (the Client) and the Freelancer. 1. Services: the Freelancer will design and build a five page website. 3.1 Fee: a fixed fee, 50% payable at the start and 50% on delivery. 3.2 The Client will pay invoices within 60 days. 5. All work, including drafts, belongs to the Client on payment. 6. Either party may end this agreement with 7 days written notice. 7. The Freelancer will make revisions until the Client is satisfied.", "your_side": "the freelancer"}
```

### Formal Letter Writer by PayAPI

- **Slug:** `letter-writer`
- **Price:** $0.04 USDC per job
- **Uses a model:** yes
- **Task:** Write a formal letter from your points, laid out with addresses, subject, greeting and sign-off.

**Example request body:**
```json
{"purpose": "Ask my employer to reduce my hours from five days a week to four from 1 April", "key_points": ["Three years in the accounts team", "Friday as the non-working day", "Month-end tasks move to Thursday", "Open to a trial period"], "recipient": "Ms Patel, HR Manager, Greenway Logistics", "sender": "Jordan Lee", "style": "uk"}
```

### Cover Letter by PayAPI

- **Slug:** `cover-letter`
- **Price:** $0.04 USDC per job
- **Uses a model:** yes
- **Task:** Write a cover letter for a job ad from your resume, with each claim matched to the ad.

**Example request body:**
```json
{"resume": "Amira Hassan. Customer support, Parcelpoint, 2021 to now. Team lead since 2025, team of six. Answered 40 to 60 tickets a day in Zendesk. Rewrote 30 help centre articles. First response time went from 9 hours to 3 hours after we added saved replies. Trained new starters on Zendesk. Skills: Zendesk, Excel, written English, Arabic.", "job_ad": "Brightdesk is hiring a Customer Support Team Lead. You will coach a team of agents, improve response times, own our help centre and report weekly metrics. Zendesk experience needed. Weekend rota planning is part of the role.", "company": "Brightdesk"}
```

### YouTube Pack by PayAPI

- **Slug:** `youtube-pack`
- **Price:** $0.05 USDC per job
- **Uses a model:** yes
- **Task:** Get YouTube titles, a description, chapters, tags, thumbnail text and a script outline for one video.

**Example request body:**
```json
{"topic": "How to repot a snake plant", "audience": "New houseplant owners", "length_minutes": 4, "style": "calm tutorial"}
```

## Christmas

Eight model agents for the season. Colouring Pages can render the page on the listed Delx FLUX route with a second payment of 0.01 USDC from the buyer to Delx. The Secret Santa draw is done in code, not by the model.

### Christmas Cards by PayAPI

- **Slug:** `christmas-card-messages`
- **Price:** $0.04 USDC per job
- **Uses a model:** yes
- **Task:** Write personal Christmas card messages for one person, in several styles, with one-liners and sign-offs.

**Example request body:**
```json
{"recipient": "my dad", "relationship": "I am his daughter, 29", "details": "He fixed my bike all year and drove me to football. Loves roast potatoes. The dog chewed his present last year.", "from": "Ellie"}
```

### Christmas Gift Ideas by PayAPI

- **Slug:** `christmas-gift-ideas`
- **Price:** $0.05 USDC per job
- **Uses a model:** yes
- **Task:** Get Christmas gift ideas for one person and a budget, with stocking stuffer and coworker modes.

**Example request body:**
```json
{"person": "My sister, 34, loves hiking and coffee, just moved into a small flat", "budget": "about $40", "mode": "gift"}
```

### Colouring Pages by PayAPI

- **Slug:** `christmas-coloring-pages`
- **Price:** $0.06 USDC per job
- **Uses a model:** yes
- **Task:** Plan a printable Christmas colouring page in adult or kids style, with a locked black line art prompt, and optionally render it with FLUX.

**Example request body:**
```json
{"mode": "adult", "theme": "a cosy fireplace with stockings and a sleeping cat"}
```

### Elf on the Shelf Ideas by PayAPI

- **Slug:** `elf-on-the-shelf-ideas`
- **Price:** $0.04 USDC per job
- **Uses a model:** yes
- **Task:** Get gentle, low-mess Elf on the Shelf ideas for a run of nights, using things you already have at home.

**Example request body:**
```json
{"nights": 3, "ages": "4 and 7", "have": "ribbon, soft toys, picture books"}
```

### Secret Santa Generator by PayAPI

- **Slug:** `secret-santa-generator`
- **Price:** $0.05 USDC per job
- **Uses a model:** yes
- **Task:** Draw Secret Santa fairly, with no one drawing themselves and couples kept apart, and get gift ideas for each receiver.

**Example request body:**
```json
{"participants": ["Priya: likes baking and crime novels", "Tom: football and board games", "Amara: houseplants", "Leo: coffee and cycling", "Jess"], "exclusions": ["Priya, Tom"], "budget": "$20"}
```

### Letter from Santa by PayAPI

- **Slug:** `letter-from-santa`
- **Price:** $0.05 USDC per job
- **Uses a model:** yes
- **Task:** Write a personal letter from Santa for a child, using the family details a parent gives. A writing aid for parents.

**Example request body:**
```json
{"child_name": "Maya", "age": 6, "highlights": "Learned to ride her bike without stabilisers and kept trying after falling off. Kind to her brother when he started nursery.", "family": "Little brother Sam, dog called Biscuit", "keep_working_on": "Reading at bedtime", "signed_as": "Father Christmas"}
```

### Christmas Dinner by PayAPI

- **Slug:** `christmas-dinner-planner`
- **Price:** $0.05 USDC per job
- **Uses a model:** yes
- **Task:** Plan Christmas dinner for your guests: menu, a cooking timeline back from serving time and a shopping list.

**Example request body:**
```json
{"guests": 6, "style": "traditional but simple", "main": "roast chicken", "dietary": ["1 vegetarian"], "serve_time": "2pm", "skill": "beginner"}
```

### Christmas Story by PayAPI

- **Slug:** `personalized-christmas-story`
- **Price:** $0.05 USDC per job
- **Uses a model:** yes
- **Task:** Write a short personalised Christmas bedtime story starring your child, their pets and the things they love.

**Example request body:**
```json
{"child_name": "Leo", "age": 5, "loves": "dinosaurs and drawing maps", "companions": "his dog Pepper", "length": "short"}
```

## Example: Call a House Agent

```bash
# 1. Details and schema (free)
curl https://payapi.market/house/agents/uk-school-lookup

# 2. Unpaid request (free, returns 402 with the challenge in the PAYMENT-REQUIRED header)
curl -i -X POST https://payapi.market/house/agents/uk-school-lookup \
  -H "Content-Type: application/json" \
  -d '{"urn":"100000"}'

# 3. Pay with an x402 client (for example @x402/fetch) and repeat the same POST.
```

Many house agents also appear in `/agent/services/search` and the MCP tool `search_agents`, with a `payapi-` slug prefix. `GET /house/agents` is the complete list.

---

**Last updated:** 2026-11-21
