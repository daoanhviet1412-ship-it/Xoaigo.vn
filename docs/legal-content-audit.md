# Xoài Go — Legal & Content Review (working draft)

**Repository:** daoanhviet1412-ship-it/Xoaigo.vn  
**Base reviewed:** `main` at `1fc6641df1b080cda578b14fe6d117b4296787f8`  
**Review date:** 2026-12-11  
**Status:** Review only. No production code, domain, deployment, database, or environment settings changed.

## 1. Scope and guardrails

This review covers public-facing legal, policy, and business-content consistency on the marketing website. It does not provide a legal opinion and does not infer the real money flow from wording alone.

- Work only on a dedicated branch and preview.
- Do not merge to `main`, promote, alias, or deploy production before content, functional, and legal review.
- Do not rename financial flows to avoid regulatory classification. Public wording must match actual operations, contracts, accounting, and settlement.
- Keep the marketing website separate from the customer, merchant, and admin applications.

## 2. Sources reviewed

### Website source
- `app/page.tsx`
- `app/layout.tsx`
- `package.json`

### Project documents supplied
- `XG-CUS-001`, version 1.8, effective date stated as 2026-12-15.
- `XG-MER-001`, internal version 1.9, effective date stated as 2026-12-15. The uploaded filename says V1.4, so filename and document metadata are inconsistent.

### Product decision / specification
- “Xoài Go — Đặc tả điểm thưởng mới & đánh giá lại audit”, dated 2026-11-11 in the Library.

## 3. Findings requiring resolution before public copy is finalized

### P0 — Money, points, and merchant settlement are not yet expressed as one consistent model

1. The website FAQ says the merchant directly receives customer payment and Xoài Go does not collect, hold, or pay on behalf of either party.
2. XG-MER-001 clauses 4.1–4.5 describe reciprocal monetary obligations: service fee/commission payable by the merchant to Xoài Go, a separate “Công nợ Xoài Go” payable/offsettable to the merchant, periodic netting, and bank settlement of the residual balance within three working days after close.
3. The newer point specification says the merchant funds 100% of the point amount; total points are calculated as transaction value × merchant promotion rate, then allocated 70% to the customer and 30% to Xoài. It explicitly says this calculation contains POINTS only, not a cash revenue line. It also says POINTS and VND must not be combined or assumed to convert 1:1.

**Required owner decision:** document the real operational flow for (a) customer payment to merchant, (b) merchant-funded point obligation, (c) customer redemption at the same or a different merchant, (d) any cash reimbursement/settlement by Xoài Go, and (e) the service fee/commission. Identify who holds each bank account and when money moves. Do not publish an absolute “does not collect/hold/pay on behalf” statement until this is verified against actual operations and payment-provider/bank arrangements.

### P0 — Point valuation / redemption and reserve coverage are unresolved

The newer point specification explicitly leaves unresolved:
- the redemption/payment value of a point where no 1:1 conversion is assumed; and
- the definition of what “equivalent” means when comparing circulating points with cash reserve.

The consumer terms refer to points/vouchers reducing payment at merchants and to their “value”, but do not fully specify a redemption formula, reserve coverage test, or settlement formula. The merchant contract says valid point/voucher value can become a monetary receivable payable or offsettable to the merchant.

**Required owner decision:** approve the point unit, redemption formula, eligible merchant scope, source of funding, merchant receivable formula, reserve measurement, expiry, reversals/refunds, and treatment when redemption occurs at a different merchant. These are blockers for precise website copy and complete terms.

### P1 — Customer expiry and merchant receivable are different concepts but need an explicit explanation

- XG-CUS-001 clause 6.3 gives each customer point lot a three-month use period from availability (unless a specific campaign says otherwise).
- XG-MER-001 clause 5.3 says a valid merchant receivable is settled under the reconciliation cycle and is not automatically cancelled by the customer's three-month point expiry.

These may be intended to be different rights, but the distinction should be explicit in the documents and operational system: customer point expiry must not silently erase an already valid merchant receivable.

### P1 — Policy version and effective date control

- XG-CUS-001 states version 1.8 and effective date 2026-12-15.
- XG-MER-001 states version 1.9 internally while its filename says V1.4; it also states effective date 2026-12-15.
- Review date is 2026-12-11, so the stated effective date is still in the future.

**Required action:** confirm the approved version numbers and whether these documents are drafts, scheduled policies, or already accepted electronically. Ensure the website and apps publish the same active version and record the version accepted by each user/merchant.

### P1 — Privacy policy is referenced but not present in reviewed website navigation

XG-CUS-001 clause 10 references a separate policy, code XG-PRI-001. The current landing page footer has no visible link to that policy, and the reviewed repository tree contains only the homepage files and stylesheets; no standalone policy route or document was found.

**Required action:** locate and approve XG-PRI-001, then publish a public page and link it from all relevant registration/consent flows. Do not draft substantive privacy promises until the actual data map, processors, purposes, retention, sharing, and rights workflow are confirmed.

### P1 — Website wording currently overstates or under-specifies some operational claims

The homepage says:
- “Theo dõi giao dịch, đối soát minh bạch”;
- “ghi nhận ưu đãi minh bạch”;
- “quy trình vận hành thống nhất”;
- “cửa hàng chủ động thiết lập mức ưu đãi theo % trên bill”.

These are claims about actual system capability. Before publication, test that the current production/customer/merchant systems really record, reconcile, and expose these events and that the merchant can configure the described promotion rate and conditions. The prior technical audit documents identified demo-only or non-operational areas in a separate admin system; that audit is not proof about this marketing website, but it is a reason not to make unsupported operational claims.

## 4. Homepage content inventory

| Location | Current content | Review |
|---|---|---|
| Hero | “Một nền tảng – nhiều điểm bán – một hệ thống quyền lợi” and “Tích lũy ưu đãi…” | Broadly descriptive; final wording depends on approved point/benefit rules. |
| Customer benefits | “Tích lũy và sử dụng quyền lợi…” | Define whether this means points, vouchers, discount rights, or multiple instruments. |
| Merchant section | “đối soát minh bạch”, “mức ưu đãi theo phần trăm trên hóa đơn” | Retain only if demonstrably supported by live workflow and contract. |
| Process section | Four steps including earn/use rights and reconciliation | Align each step with the real transaction state machine and point rules. |
| FAQ — money | Says Xoài Go does not collect, hold, or pay customer purchase money | P0: verify actual money movement and reconcile with contract clauses 4–5. |
| FAQ — points | Refers to points and conditions per program | Add precise rule only after point valuation, funding, redemption, expiry, and merchant settlement are approved. |
| Footer | No visible legal entity details or policy links in current source | Add approved legal entity/contact and links to applicable policies after confirmation. |

## 5. Required documents and public routes

The two supplied documents reference additional policies that were not present in the reviewed upload set. Build the final publication checklist only after obtaining the approved versions.

- XG-PRI-001 — Personal Data Protection / Privacy Policy.
- Any approved platform operating rules / e-commerce notification or registration information required for the actual business model.
- Customer terms and point/voucher program rules.
- Merchant cooperation agreement and commercial appendices.
- Complaint, dispute, cancellation, reversal, and refund procedure.
- Campaign-specific terms and conditions, where campaigns are offered.

Do not create a policy route that displays placeholder or unapproved legal text as if it were effective.

## 6. Next implementation sequence

1. Owner confirms the actual money and point flow, including redemption and settlement.
2. Legal/business owner confirms approved policy versions, effective dates, and entity/contact details.
3. Obtain missing approved policies and the current seven-document submission checklist.
4. Rewrite homepage FAQ and claims to match the approved model; add legal footer and policy pages using only approved text.
5. Run content review, route/link tests, mobile review, and preview build.
6. Open a PR for review. Production remains untouched until explicit approval and a separate release decision.

## 7. Change log

- 2026-12-11: Initial source-based review recorded. No homepage or legal copy changed pending resolution of P0 items.
