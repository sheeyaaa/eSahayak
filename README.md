# MarkSetu — Indian Trademark Registration & Tracking Prototype

Interactive, zero-dependency frontend prototype demonstrating an end-to-end Indian trademark filing (Form TM-A) and post-filing tracking experience.

## Frontend Access

- **Vercel Deployment :** [View Live Demo](https://esahayak-eight.vercel.app/)
  - Since this is a static HTML/CSS/ES-module app (`index.html`, `styles.css`, `src/`), deploying the repository root to Vercel works with zero build configuration.

## Key Conversion & Drop-Off Checkpoints to Monitor

When testing or measuring user behaviour on this prototype, focus on three critical points where users decide whether to move ahead or drop off:

1. **Starting Trademark Registration (`Home` → `Register Your Trademark`)**
   - *What we check:* How many visitors actually click through and start the registration flow.
   - *Why it matters:* Reflects initial trust—whether first-time founders and small business owners feel the platform looks safe, clear, and credible enough to share business details.

2. **Uploading Supporting Documents (`Step 7: Documents`)**
   - *What we check:* How many users upload real files (PAN, MSME/Udyam, User Affidavit) instead of dropping off when asked for paperwork.
   - *Why it matters:* Separates casual curiosity ("just clicking boxes") from genuine intent and readiness to file.

3. **Lawyer Conflict Check Token Page (`Step 9: ₹499 Token Deposit`)**
   - *What we check:* Whether users proceed past the `₹499` token payment before a human lawyer checks existing trademarks/patents and before the `₹4,500+` government fee is charged.
   - *Why it matters:* This is the highest-friction step—some users may see an upfront token fee as a deal-breaker, yet it prevents spam/misuse and protects users from losing `₹4,500+` on conflicted marks. Once a user pays the token, they have money at stake (`₹499` adjusted into the final bill) and are significantly more likely to complete the entire filing process.
[ChatGPT Link] (https://chatgpt.com/share/6b1b02dc-e478-83ee-b0ab-b6035011b3bf)
[AntiGravity] (https://docs.google.com/document/d/11GgGM8bL9EOdbXNGmZBqRcFO5sxz9Hjp9cx5wtCSjvg/edit?usp=sharing)