# OrbitPay Agent — Stellar Hacks: Full Orbit

**AI agents pay per API call in XLM on Stellar.** OrbitPay is an x402-style
agent-payments demo: a paid API endpoint issues a memo-bound invoice, an agent
wallet pays it on-chain, and the content unlocks only after the payment lands.
Every purchase leaves a public on-chain receipt judges can verify.

- **Live demo (testnet, one click):** https://sandirumput.github.io/orbitpay-agent/
- **Repo:** https://github.com/sandirumput/orbitpay-agent
- **Track fit:** agent payments (x402/MPP mixtape track)

## How it works

1. Client requests a paid resource → server/page creates an invoice
   `{id, amount: 1 XLM, destination, memo: id}`.
2. The agent wallet pays the invoice on Stellar testnet with the invoice id as
   the transaction memo, binding payment to invoice.
3. Payment verified on Horizon → brief/content unlocks, explorer link returned
   as the receipt.

## Verified on Stellar testnet

- Payment tx (29 Dec 2026): `ff601339aadb36a5d80434178a83e21f055f40cbbceadd548e3fc7d136fe4650`
  https://stellar.expert/explorer/testnet/tx/ff601339aadb36a5d80434178a83e21f055f40cbbceadd548e3fc7d136fe4650
- Earlier payment tx: `a91e4296633d34323e0d5b42ad3e51a92aa5c898e6ccdc19321f4ee5c7899a5b`
  https://stellar.expert/explorer/testnet/tx/a91e4296633d34323e0d5b42ad3e51a92aa5c898e6ccdc19321f4ee5c7899a5b

## Run it

Hosted demo is static (`index.html`, Stellar SDK vendored) — open the live
demo link and click buy. No wallet extension, no real money: Friendbot funds
fresh testnet wallets in-browser.

Server version (same flow as an API):

```bash
npm i
node server.mjs        # http://localhost:8791
# POST /api/invoice            -> memo-bound invoice
# POST /api/pay-demo/:id       -> demo agent pays, returns brief + tx
# GET  /api/invoice/:id        -> invoice status
# GET  /api/health
```

Behind a proxy: `NODE_USE_ENV_PROXY=1 node server.mjs`.

## Honest labels

The brief content is sample/rules-generated. The demo payer is a fresh
Friendbot-funded testnet wallet simulating the agent; a production version
would plug in a real agent wallet (x402/MPP) and verify the memo payment
server-side before unlocking. Testnet only — no mainnet funds involved.
