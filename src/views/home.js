import { TRADEMARK_TYPES } from '../data.js';
import { icon } from '../icons.js';
import { esc } from '../utils.js';

export function renderHomeView(state) {
  const hasSavedDraft = Boolean(state.lastSavedAt);
  return `
    <section class="hero">
      <div class="hero-content">
        <div class="pill pill-indigo">${icon('sparkles', 14)} Built for Indian Founders, Creators & Small Businesses</div>
        <h1>Protect your brand name &amp; logo—without legal jargon.</h1>
        <p class="hero-sub">
          File your Indian Trademark (Form TM-A) step by step in plain English, understand your fees upfront,
          and track every IP India update in one calm dashboard.
        </p>
        <div class="hero-actions">
          <button class="btn btn-primary btn-lg" data-action="start-journey">
            Register Your Trademark ${icon('arrowRight', 18)}
          </button>
          <button class="btn btn-secondary btn-lg" data-route="dashboard">
            Explore Tracking Dashboard
          </button>
          ${hasSavedDraft ? `<button class="btn btn-ghost" data-route="wizard">Resume Draft (Step ${state.wizardStep})</button>` : ''}
        </div>
        <p class="disclaimer-inline">
          ${icon('info', 15)} <strong>Interactive Prototype:</strong> All searches, application numbers, payments, and IP India updates shown here are illustrative demo simulations. Trademark registration is always subject to IP India examination and cannot be guaranteed.
        </p>
      </div>
      <div class="hero-card">
        <div class="mini-dash-preview">
          <div class="mini-dash-top">
            <span class="badge badge-success">Registered ® (Demo)</span>
            <span class="muted small">App # DEMO-6482910</span>
          </div>
          <div class="mini-brand-row">
            <div class="brand-monogram">CC</div>
            <div>
              <strong>ChaiCraft™</strong>
              <div class="muted small">Class 30 &amp; Class 43 • Wordmark</div>
            </div>
          </div>
          <div class="mini-steps">
            <div class="mini-step done">${icon('check', 14)} Form TM-A Filed &amp; Number Issued</div>
            <div class="mini-step done">${icon('check', 14)} Examination Cleared</div>
            <div class="mini-step active">${icon('clock', 14)} 4-Month Journal Window Tracked</div>
            <div class="mini-step">${icon('award', 14)} Registration Certificate Issued</div>
          </div>
        </div>
      </div>
    </section>

    <section class="stats-strip" aria-label="Illustrative platform outcomes">
      <div class="stat-card">
        <div class="stat-value">95%</div>
        <div class="stat-label"><strong>Cleared in one go (Illustrative)</strong></div>
        <p class="small muted">Users who complete our pre-filing lawyer conflict check typically pass initial filing without re-applying.</p>
      </div>
      <div class="stat-card">
        <div class="stat-value">2–3 tries</div>
        <div class="stat-label"><strong>Average DIY attempts</strong></div>
        <p class="small muted">Filing directly without checking existing names &amp; classes often takes a few tries and extra govt fees.</p>
      </div>
      <div class="stat-card">
        <div class="stat-value">₹499 → ₹0</div>
        <div class="stat-label"><strong>Token fee adjusted at checkout</strong></div>
        <p class="small muted">Small token deposit unlocks human lawyer verification before full payment, then deducts from your final bill.</p>
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <h2>How Trademark Registration Works in India</h2>
        <p class="muted">We break down the IP India process into three simple phases.</p>
      </div>
      <div class="grid-3">
        <div class="card">
          <div class="step-num">01</div>
          <h3>Check &amp; File (Day 1)</h3>
          <p class="muted">Search for similar brands, pick your business classes with AI help, upload simple ID proofs, and get your TM-A application number.</p>
        </div>
        <div class="card">
          <div class="step-num">02</div>
          <h3>Exam &amp; Journal Wait</h3>
          <p class="muted">IP India reviews uniqueness. If they ask questions (an "objection"), we notify you clearly with next steps and deadlines.</p>
        </div>
        <div class="card">
          <div class="step-num">03</div>
          <h3>Registered for 10 Years</h3>
          <p class="muted">After a 4-month public notice period in the Trademark Journal, your Registration Certificate is issued and you unlock ®.</p>
        </div>
      </div>
    </section>

    <section class="stats-strip" aria-label="Illustrative platform outcomes">
      <div class="stat-card">
        <div class="stat-value">95%</div>
        <div class="stat-label"><strong>Cleared in one go (Illustrative)</strong></div>
        <p class="small muted">Users who complete our pre-filing lawyer conflict check typically pass initial filing without re-applying.</p>
      </div>
      <div class="stat-card">
        <div class="stat-value">2–3 tries</div>
        <div class="stat-label"><strong>Average DIY attempts</strong></div>
        <p class="small muted">Filing directly without checking existing names &amp; classes often takes a few tries and extra govt fees.</p>
      </div>
      <div class="stat-card">
        <div class="stat-value">₹499 → ₹0</div>
        <div class="stat-label"><strong>Token fee adjusted at checkout</strong></div>
        <p class="small muted">Small token deposit unlocks human lawyer verification before full payment, then deducts from your final bill.</p>
      </div>
    </section>

    <section class="section">
      <div class="section-head-row">
        <div>
          <h2>What Can You Protect?</h2>
          <p class="muted">Not sure what counts as a trademark? Here are the four common types in India.</p>
        </div>
        <button class="btn btn-secondary" data-route="explainer">Read Beginner's Guide ${icon('arrowRight', 16)}</button>
      </div>
      <div class="grid-4">
        ${TRADEMARK_TYPES.map((t) => `
          <div class="card card-compact">
            <span class="pill pill-slate">${esc(t.legalTerm)}</span>
            <h3 style="margin-top:10px">${esc(t.label)}</h3>
            <p class="muted small">${esc(t.tagline)}</p>
            <p class="small" style="margin-top:8px;color:var(--primary)">${esc(t.example)}</p>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}

export function renderAuthView(state) {
  return `
    <div class="narrow-wrap">
      <div class="card">
        <div class="demo-banner">${icon('info', 16)} Simulated Sign-In — No real account or OTP SMS required.</div>
        <h1>Save &amp; Track Your Trademark</h1>
        <p class="muted">Create your demo workspace so your application progress, receipt, and status timeline stay saved.</p>

        <form id="auth-form" class="form-stack">
          <label class="field">
            <span>Your Full Name</span>
            <input type="text" name="name" value="${esc(state.user.name)}" required placeholder="e.g., Priya Nair" />
          </label>
          <div class="grid-2">
            <label class="field">
              <span>Email Address</span>
              <input type="email" name="email" value="${esc(state.user.email)}" required placeholder="you@business.in" />
            </label>
            <label class="field">
              <span>Mobile Number (for OTP simulation)</span>
              <input type="tel" name="phone" value="${esc(state.user.phone)}" required placeholder="+91 98765 43210" />
            </label>
          </div>
          <label class="field">
            <span>Simulated 4-Digit OTP <span class="muted small">(pre-filled for demo: 1234)</span></span>
            <input type="text" name="otp" value="1234" maxlength="6" required />
          </label>
          <div class="row-between" style="margin-top:8px">
            <button type="button" class="btn btn-ghost" data-route="home">${icon('arrowLeft', 16)} Back</button>
            <button type="submit" class="btn btn-primary btn-lg">Verify &amp; Continue ${icon('arrowRight', 16)}</button>
          </div>
        </form>
      </div>
    </div>
  `;
}

export function renderExplainerView() {
  return `
    <div class="narrow-wrap">
      <div class="card">
        <div class="pill pill-indigo">${icon('sparkles', 14)} Plain-English Guide</div>
        <h1 style="margin-top:10px">What is a Trademark &amp; Why Does It Matter?</h1>
        <p class="muted">A trademark is your business's legal identity—it stops copycats from using a confusingly similar name or logo to sell products like yours.</p>

        <div class="grid-2" style="margin-top:20px">
          ${TRADEMARK_TYPES.map((t) => `
            <div class="subcard">
              <div class="row-between">
                <strong>${esc(t.label)}</strong>
                <span class="badge badge-neutral">${esc(t.legalTerm)}</span>
              </div>
              <p class="small muted" style="margin-top:6px">${esc(t.tagline)}</p>
              <p class="small" style="margin-top:6px"><strong>Example:</strong> ${esc(t.example)}</p>
              <p class="small muted" style="margin-top:4px">${esc(t.bestFor)}</p>
            </div>
          `).join('')}
        </div>

        <div class="callout callout-info" style="margin-top:20px">
          ${icon('info', 18)}
          <div>
            <strong>™ vs ® — What's the difference?</strong>
            <p class="small" style="margin-top:4px">
              You can place <strong>™</strong> next to your brand the very same day you file your application and get an Application Number.
              You can use <strong>®</strong> only after IP India approves your mark and issues the Registration Certificate (usually 6–14 months).
              Registration depends on IP India examination and is never guaranteed upfront.
            </p>
          </div>
        </div>

        <div class="row-between" style="margin-top:24px">
          <button class="btn btn-ghost" data-route="home">${icon('arrowLeft', 16)} Back to Home</button>
          <button class="btn btn-primary btn-lg" data-action="begin-wizard">Start Application Step 1 ${icon('arrowRight', 16)}</button>
        </div>
      </div>
    </div>
  `;
}
