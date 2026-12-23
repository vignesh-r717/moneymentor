# MoneyMentor — Financial Fraud Awareness Simulator

IDEA SPARK 2026 project. *Practise the scam safely today, so a real scam fails tomorrow.*

## Run in VS Code (Windows)

1. Unzip `moneymentor-complete.zip`
2. Open the `moneymentor` folder in VS Code
3. Open terminal: **Terminal → New Terminal**
4. Run:
   ```
   npm install
   npm run dev
   ```
5. Open http://localhost:3000

Stop server: `Ctrl + C`

> If PowerShell blocks npm, use `npm.cmd install` and `npm.cmd run dev`, or run
> `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once.

## Optional AI checking

App works **without any key** using rule-based heuristics.

For Gemini AI message/screenshot analysis:
1. Copy `.env.example` to `.env.local`
2. Put your own key: `GEMINI_API_KEY=your_key_here`
3. Restart `npm run dev`

Never share/commit `.env.local`.

## Features

- **Scam Simulator** — 6 TRAINING-watermarked scenarios: UPI collect request,
  bank KYC call, WhatsApp "Hi Amma", QR refund, job/investment,
  screen-sharing/delivery. Decision choices, red-flag explanations, scoring,
  shield score, certificate on completing all 6.
- **Check Before You Trust** — paste suspicious message/link or upload
  screenshot → 0–100 risk score, red flags, safe steps. One-tap demo messages
  for judges. Heuristics offline; Gemini AI if key present.
- Large-text (elderly-friendly) toggle, 4 golden rules,
  1930 / cybercrime.gov.in first-hour steps.

Note: audio checking is **not** included. Checker gives guidance, not 100%
proof — always verify with bank/official app.

## Tech

Next.js 15, React 19, JavaScript. No database; progress in browser localStorage.
Screenshots are analysed in memory, not stored.

## v2 Interactive Upgrade (23 Dec 2026)
- Premium animated UI, dark/light mode, elderly large-text mode
- Gamification: XP, levels, day streak, badges, local leaderboard
- Interactive scammer-chat typing simulation in every scenario
- Spot the Red Flags tap game (+XP)
- Animated risk gauge, confetti certificate
- Mobile responsive
