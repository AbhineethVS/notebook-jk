# Billing

PoC ships **BYOK only**. Do not build accounts, Stripe, or hosted keys until the inject UX passes.

## Why not “we hold keys + monthly fee” first

Google can break the DOM overnight. A prepaid month for a dead injector feels like a scam, and token cost still burns if metering is sloppy.

## Path

| Stage | Money |
|---|---|
| PoC / early | User’s own keys. Gemini path free (native). |
| Paid (later) | **Credits** or a small allowance, billed only when a non-Gemini answer succeeds |
| Avoid first | Unlimited monthly Claude/GPT tied to unbroken injection |

## Outage policy (when paid exists)

If injection is broken for N days: pause metering, extend credits, or refund easily. State this at purchase.

Hosted keys are fine later for convenience. Sell successful usage, not a promise that Google’s UI never changes.
