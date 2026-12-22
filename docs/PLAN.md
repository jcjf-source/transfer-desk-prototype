# Transfer desk: plan

An internal operations tool for handling UK investment transfers in and out, covering ISA, GIA and SIPP accounts, on behalf of one or more client platforms. Only the operations team logs in.

Rules were researched in December 2026. **This is a planning document, not legal or compliance advice.** Compliance must confirm every rule and deadline before it is used on a real case.

## Goals

- Record every transfer as a case and show staff what to do next.
- Block unsafe payments and skipped checks.
- Track regulatory deadlines and client service levels separately.
- Show afterwards who decided what, when and why.

## How the work is structured

**Request** → **Transfer** (one per account) → **Asset line** (each holding or cash amount)

One request can include an ISA, a GIA and a SIPP that move at different speeds. A transfer closes only when every asset line is settled, sold or rejected, and residual cash and dividends are dealt with.

### Stages

| Direction | Stages |
|---|---|
| In | Application → Provider request → Valuation → Assets moving → Reconciliation → Closed |
| Out | Request → Checks → Assets moving → Payment → Final paperwork → Closed |

A transfer can also be waiting for the client or rejected. The real system also needs withdrawn and returned.

## Rules by account type

Queues, documents, approvals and audit are shared. Each account type adds its own checks, deadlines and letters.

| Account | What its rules must handle |
|---|---|
| GIA | Matching ownership, joint accounts, and purchase costs and dates for capital gains tax. Selling to cash can trigger a gain. A change of owner needs separate treatment. |
| ISA | Manager-to-manager transfer, transfer history, current-year subscriptions and partial transfers |
| SIPP | Scam checks, safeguarded benefits, crystallised funds and payment blocks |
| Junior and Lifetime ISA (later) | Eligibility, registered contact, and Lifetime ISA bonus and withdrawal history |

### Current rules and expected changes

| Area | Position when researched | Effect on the design |
|---|---|---|
| ISA time limits | [15 working days for cash ISA to cash ISA, 30 calendar days for other types](https://www.gov.uk/guidance/transfer-an-isa-if-youre-an-isa-manager) | Deadline depends on ISA type |
| ISA changes, 6 April 2027 | Under-65s will [no longer be able to move stocks and shares ISA money into a cash ISA](https://www.hl.co.uk/news/isa-reforms-2027-what-the-changes-mean-for-investors-and-savers). Final regulations not confirmed. | Rules carry effective dates |
| Pension scam checks | Red and amber flags apply under the 2021 regulations. [DWP plans changes for April 2027](https://www.xpsgroup.com/news-views/insights-briefings/dwp-responds-transfer-regulations-consultation/), including removing the overseas investment flag. | Each case records the rule version used |
| Safeguarded pension benefits | [Regulated advice required above £30,000](https://www.fca.org.uk/consumers/pension-transfer-advice-what-expect) | Payment blocked until the check passes |
| Non-advised DC pension transfers | The FCA [proposed](https://www.fca.org.uk/publication/consultation/cp25-39.pdf) acknowledgement in 2 business days and data in 10. No final rules found. | Deadlines are settings, not code |
| In-specie fund transfers | Platforms must [offer retail clients the option for units and request unit class conversions where needed](https://handbook.fca.org.uk/handbook/COBS/6/1H.html), subject to conditions | Route, consent and conversion tracked per holding |
| Overseas pension transfers (later) | [HMRC report due within 60 days](https://www.gov.uk/government/publications/pension-schemes-transferring-uk-tax-relieved-pension-assets-apss-262) | Separate workflow |

**Not verified:** the six-month limit used for SIPPs, and the three-month guarantee on defined benefit values.

## Main components

- **Work queue:** one list across all clients, ordered by urgency, with the client clear on every screen
- **Two clocks:** the regulatory deadline and the client's service level. A client question can pause the service clock where the contract allows. The regulatory clock keeps running unless the rules say otherwise.
- **Client questions:** refer a case, record the answer and keep both in the history
- **Client settings:** branding, letters, account types, contacts, approval limits and service levels
- **Scam checks:** flags, evidence, reasons and a recorded human decision
- **Assets:** fund and share class records, expected against received units, consent to sell, and settlement tracking
- **Payments:** bank detail checks, with one person preparing and another approving
- **Documents and letters:** uploads, client-branded templates and chasers
- **Provider directory:** schemes, contacts, verified bank details and past concerns
- **Audit and reporting:** permanent history, turnaround, breaches, workload, quality checks and client reports

## Suggested technology

- One TypeScript application (Next.js) with PostgreSQL
- Stages defined in code and tested. Deadlines, checklists and rule versions held as data.
- Company single sign-on, role-based access, encryption, UK hosting and retention rules
- Every record belongs to one client, enforced in the database and the application, with tests that try to cross the boundary
- Integrations behind adapters, so staff can work by hand first. Candidates are the client platform, electronic transfer messaging, payments, identity checks and email.

## Build order

### Before building

1. Run five recent cases, with names removed, through the prototype with people who handle transfers. Note missing steps and wrong order.
2. Agree who does, approves and is accountable for scam decisions, payments, trades and stock movements, investor letters, complaints and HMRC reports.
3. Get compliance sign-off on the first set of rules.
4. Confirm the client systems, sign-on provider and hosting.
5. Take specialist advice on regulatory permissions if client money or assets will be controlled.

### First release: ISA cash transfer in

| Order | Build | Finished when |
|---|---|---|
| 1 | Login, roles and client separation | Tests prove staff can't open a client's cases without access |
| 2 | Database, cases and permanent audit history | Every change shows who, when and why, and can't be edited |
| 3 | Work queue with both clocks | Deadlines match examples compliance worked out by hand |
| 4 | ISA cash transfer-in stages and checks | A case can't skip a required check |
| 5 | Documents, letters and chasers | A case can be completed without a separate spreadsheet |
| 6 | Pilot alongside the current process | Both give the same result on real cases |

**No real investor data** until hosting, access controls, a security test and the data protection assessment are done.

### Later releases

1. GIA cash transfers in
2. ISA and GIA cash transfers out, with payment approval
3. Service-level reporting for clients
4. ISA and GIA in-specie transfers
5. SIPP cash, then SIPP in-specie transfers
6. Electronic messaging and other integrations
7. Junior and Lifetime ISAs, workplace pensions, defined benefit and overseas transfers

SIPPs move earlier if they cause most of the workload or risk.

## Main risks

| Risk | Response |
|---|---|
| Rules change during the build | Dated rule versions and a named compliance owner |
| Integration access is slow | Start those conversations during discovery, and support manual working first |
| Scope grows through unusual cases | Record them in the system, but process them outside it at first |
| One client's details used for another | Client shown on every screen, with access and data separated |

## Open questions

- Who makes the final decision on flagged SIPP transfers? The prototype assumes the client.
- Who releases payments, and from whose account?
- Which client systems must this work with?
- What is the monthly volume by account type, and cash against in specie?
- Are investment bonds or other account types needed?

## What the prototype simplifies

- Every ISA uses the 30-day limit.
- Scam flags are shortened and are not the full legal test.
- There is no login, database, document upload or integration. Nothing is sent.
- People, platforms, providers and results are made up.
