# Stellar Hacks: Full Orbit — submission (ready to paste)

Deadline: Rise In page shows 29 Dec 2026 20:59 UTC = 30 Dec 03:59 WIB;
DoraHacks listings say 20:00 UTC = 03:00 WIB — treat 03:00 WIB as safe deadline.
Official: https://www.risein.com/programs/stellar-hacks-full-orbit
Also listed: https://dorahacks.io/hackathon/stellar-hacks-full-orbit/detail
Requirements verified 29 Dec 2026: public open-source repo + clear README,
something running on Stellar (testnet ok) with tx hashes, clear run
instructions. Demo video optional.

## Fields

- Project name: OrbitPay Agent
- Tagline: AI agents pay per API call in XLM on Stellar — x402-style
  micropayments, memo-bound invoices, on-chain receipts, content unlock.
- Repo: https://github.com/sandirumput/orbitpay-agent
- Live demo: https://sandirumput.github.io/orbitpay-agent/
- Demo video (43s): https://github.com/sandirumput/orbitpay-agent/raw/master/orbitpay-demo.mp4
- Description: OrbitPay is an agent-payments demo for the x402/MPP track.
  A paid endpoint issues a memo-bound invoice {id, 1 XLM, memo=id}; the agent
  wallet pays it on Stellar testnet with the invoice id as memo, binding
  payment to invoice; Horizon verification unlocks the content and returns
  the explorer link as a public receipt. One-click hosted demo (Friendbot
  funds fresh testnet wallets in-browser, no extension, no real money) plus
  the same flow as a Node API in server.mjs.
- Verified testnet tx: ff601339aadb36a5d80434178a83e21f055f40cbbceadd548e3fc7d136fe4650
  https://stellar.expert/explorer/testnet/tx/ff601339aadb36a5d80434178a83e21f055f40cbbceadd548e3fc7d136fe4650
  Earlier: a91e4296633d34323e0d5b42ad3e51a92aa5c898e6ccdc19321f4ee5c7899a5b
- Honest labels: brief is sample/rules-generated; demo payer is a fresh
  Friendbot-funded testnet wallet simulating the agent. Testnet only.

## Status 29 Dec 2026 ~09:40 WIB

Demo hosted + verified live (HTTP 200), video produced (43s, frames checked),
fresh testnet payment verified, README updated, secret scan clean, pushed
(1c4c3ed). NOT yet submitted: submit form needs logged-in browser session
(Rise In GitHub sandirumput) — parent/Hoshi browser step, paste fields above.
Shadow-judge note: working product + live demo + real tx vs field of top-10
paid ($400-$3,000); honest MVP, credible mid-field, submit (deadline <18h).
