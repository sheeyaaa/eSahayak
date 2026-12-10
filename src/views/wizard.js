import {
  APPLICANT_TYPES,
  BUSINESS_PRESETS,
  INDIAN_STATES,
  NICE_CLASSES,
  TOKEN_CHECK_FEE,
  TRADEMARK_TYPES,
  calculateFees,
  recommendClasses,
  searchIllustrativeMarks,
} from '../data.js';
import { icon } from '../icons.js';
import { esc, inr, makeSampleLogoSvgDataUrl } from '../utils.js';

export const WIZARD_STEPS = [
  'Mark Type',
  'Applicant',
  'Name & Logo',
  'Brand Search',
  'Classes (AI)',
  'Usage Claim',
  'Documents',
  'Review',
  'Lawyer Check',
  'Pay & File',
];

function renderStepper(currentStep, lastSavedAt) {
  return `
    <div class="wizard-top">
      <div class="row-between" style="margin-bottom:12px">
        <div class="small muted">Step <strong>${currentStep}</strong> of ${WIZARD_STEPS.length}: <strong>${WIZARD_STEPS[currentStep - 1]}</strong></div>
        <div class="autosave-pill">${icon('check', 13)} ${lastSavedAt ? `Autosaved ${lastSavedAt}` : 'Autosave active'}</div>
      </div>
      <div class="stepper">
        ${WIZARD_STEPS.map((label, i) => {
          const num = i + 1;
          const cls = num < currentStep ? 'done' : num === currentStep ? 'active' : '';
          return `
            <button type="button" class="step-chip ${cls}" data-goto-step="${num}" title="Go to ${label}">
              <span class="step-dot">${num < currentStep ? '✓' : num}</span>
              <span class="step-label">${label}</span>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderNavButtons(step, nextLabel = 'Save & Continue', disableNext = false) {
  return `
    <div class="wizard-nav">
      ${step > 1
        ? `<button type="button" class="btn btn-ghost" data-wizard-prev>${icon('arrowLeft', 16)} Back</button>`
        : `<button type="button" class="btn btn-ghost" data-route="explainer">${icon('arrowLeft', 16)} Guide</button>`}
      <button type="button" class="btn btn-primary btn-lg" data-wizard-next ${disableNext ? 'disabled' : ''}>
        ${nextLabel} ${icon('arrowRight', 16)}
      </button>
    </div>
  `;
}

export function renderWizardView(state) {
  const f = state.form;
  const step = state.wizardStep;
  const fees = calculateFees({
    applicantType: f.applicantType,
    hasMsmeOrStartup: f.hasMsmeOrStartup,
    classCount: f.selectedClasses.length,
    tokenPaid: f.tokenPaid,
  });

  let body = '';

  if (step === 1) {
    body = `
      <h2>What would you like to protect?</h2>
      <p class="muted">Choose what customers recognize first. Most Indian startups begin with a <strong>Brand Name</strong>.</p>
      <div class="grid-2" style="margin-top:16px">
        ${TRADEMARK_TYPES.map((t) => `
          <label class="select-card ${f.trademarkType === t.id ? 'selected' : ''}">
            <input type="radio" name="trademarkType" value="${t.id}" ${f.trademarkType === t.id ? 'checked' : ''} />
            <div class="row-between">
              <strong>${esc(t.label)}</strong>
              <span class="badge badge-neutral">${esc(t.legalTerm)}</span>
            </div>
            <p class="small muted" style="margin-top:6px">${esc(t.tagline)}</p>
            <p class="small" style="margin-top:6px;color:var(--primary)">${esc(t.example)}</p>
          </label>
        `).join('')}
      </div>
      ${renderNavButtons(step)}
    `;
  } else if (step === 2) {
    const selectedType = APPLICANT_TYPES.find((a) => a.id === f.applicantType) || APPLICANT_TYPES[0];
    body = `
      <h2>Who will own this trademark?</h2>
      <p class="muted">Government fees depend on your legal entity type. Individuals &amp; MSMEs get a <strong>50% government fee concession</strong>.</p>

      <div class="grid-2" style="margin-top:14px">
        ${APPLICANT_TYPES.map((a) => `
          <label class="select-card ${f.applicantType === a.id ? 'selected' : ''}">
            <input type="radio" name="applicantType" value="${a.id}" ${f.applicantType === a.id ? 'checked' : ''} />
            <div class="row-between">
              <strong>${esc(a.label)}</strong>
              <span class="badge ${a.feeTier === 'reduced' ? 'badge-success' : 'badge-neutral'}">
                ${a.feeTier === 'reduced' ? '₹4,500/class' : '₹9,000/class'}
              </span>
            </div>
            <p class="small muted" style="margin-top:4px">${esc(a.hint)}</p>
          </label>
        `).join('')}
      </div>

      ${selectedType.msmeEligible ? `
        <div class="callout callout-info" style="margin-top:16px">
          ${icon('sparkles', 18)}
          <div style="flex:1">
            <label class="checkbox-row">
              <input type="checkbox" id="msme-toggle" ${f.hasMsmeOrStartup ? 'checked' : ''} />
              <span><strong>We have a Udyam (MSME) or Startup India (DPIIT) Certificate</strong> — reduces govt fee from ₹9,000 to ₹4,500 per class!</span>
            </label>
          </div>
        </div>
      ` : ''}

      <div class="form-stack" style="margin-top:18px">
        <div class="grid-2">
          <label class="field">
            <span>${f.applicantType === 'individual' ? 'Full Legal Name (as per PAN)' : f.applicantType === 'proprietorship' ? 'Proprietor Full Name' : 'Registered Legal Entity Name'}</span>
            <input type="text" data-field="applicantName" value="${esc(f.applicantName)}" placeholder="e.g., Aarav Sharma" />
          </label>
          ${f.applicantType === 'proprietorship' ? `
            <label class="field">
              <span>Business / Trading As Name</span>
              <input type="text" data-field="tradeName" value="${esc(f.tradeName)}" placeholder="e.g., ChaiCraft Foods" />
            </label>
          ` : f.applicantType === 'llp' || f.applicantType === 'company' ? `
            <label class="field">
              <span>CIN / LLPIN (Optional for demo)</span>
              <input type="text" data-field="entityRegNo" value="${esc(f.entityRegNo)}" placeholder="e.g., U52100KA2024PTC182910" />
            </label>
          ` : `
            <label class="field">
              <span>PAN Number</span>
              <input type="text" data-field="pan" value="${esc(f.pan)}" placeholder="ABCDE1234F" maxlength="10" />
            </label>
          `}
        </div>
        <div class="grid-2">
          <label class="field">
            <span>Business Address</span>
            <input type="text" data-field="address" value="${esc(f.address)}" placeholder="Street, Area, City" />
          </label>
          <label class="field">
            <span>State / UT (determines Registry office)</span>
            <select data-field="state">
              ${INDIAN_STATES.map((s) => `<option value="${s}" ${f.state === s ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
          </label>
        </div>
      </div>
      ${renderNavButtons(step)}
    `;
  } else if (step === 3) {
    const needsText = f.trademarkType !== 'logo';
    const needsLogo = f.trademarkType === 'logo' || f.trademarkType === 'combination';
    body = `
      <h2>Enter your trademark details</h2>
      <p class="muted">Provide the exact brand name, tagline, or logo artwork you want to register.</p>

      <div class="form-stack" style="margin-top:16px">
        ${needsText ? `
          <label class="field">
            <span>${f.trademarkType === 'slogan' ? 'Your Slogan / Tagline' : 'Brand Name'}</span>
            <input type="text" data-field="${f.trademarkType === 'slogan' ? 'sloganText' : 'markName'}"
              value="${esc(f.trademarkType === 'slogan' ? f.sloganText : f.markName)}"
              placeholder="${f.trademarkType === 'slogan' ? 'e.g., Har Ghar Swad' : 'e.g., ChaiCraft'}" />
            <span class="field-hint">Tip: Avoid purely descriptive words like "Best Chai" or "Pure Milk"—distinctive coined names get approved faster.</span>
          </label>
        ` : ''}

        ${needsLogo ? `
          <div class="subcard">
            <div class="row-between">
              <div>
                <strong>Upload Your Logo Artwork</strong>
                <div class="muted small">PNG, JPG or SVG (recommended 400×400px). Or generate a sample logo for this demo.</div>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" id="btn-sample-logo">${icon('sparkles', 14)} Use Sample Logo</button>
            </div>
            <div class="upload-row" style="margin-top:12px">
              <input type="file" id="logo-file-input" accept="image/*" />
              ${f.logoDataUrl ? `
                <div class="logo-preview-box">
                  <img src="${f.logoDataUrl}" alt="Uploaded trademark logo preview" />
                  <span class="small muted">${esc(f.logoName || 'Sample Logo')}</span>
                </div>
              ` : ''}
            </div>
            <label class="field" style="margin-top:12px">
              <span>Describe any words or elements inside your logo (optional)</span>
              <input type="text" data-field="logoDescription" value="${esc(f.logoDescription)}" placeholder="e.g., Blue stylized teacup icon with initials CC" />
            </label>
          </div>
        ` : ''}
      </div>
      ${renderNavButtons(step)}
    `;
  } else if (step === 4) {
    const query = f.markName || f.sloganText || f.logoName || 'ChaiCraft';
    const searchOut = searchIllustrativeMarks(query, f.selectedClasses);
    const riskBadge = searchOut.risk === 'high' ? 'badge-danger' : searchOut.risk === 'moderate' ? 'badge-warning' : 'badge-success';

    body = `
      <h2>Check Brand Availability</h2>
      <p class="muted">Before paying government fees, check if someone already owns an identical or similar name.</p>
      <div class="demo-banner">${icon('info', 15)} <strong>Illustrative Demo Search:</strong> Uses sample registry records—not connected to live IP India servers.</div>

      <div class="search-bar" style="margin-top:14px">
        <input type="text" id="tm-search-input" value="${esc(query)}" placeholder="Search brand name..." />
        <button type="button" class="btn btn-primary" id="btn-run-search">${icon('search', 16)} Search Marks</button>
      </div>

      <div class="callout ${searchOut.risk === 'high' ? 'callout-danger' : searchOut.risk === 'moderate' ? 'callout-warning' : 'callout-success'}" style="margin-top:14px">
        <div class="row-between" style="width:100%">
          <div>
            <strong>${esc(searchOut.summary)}</strong>
            <div class="small muted" style="margin-top:2px">Showing ${searchOut.results.length} illustrative match(es) for "${esc(query)}".</div>
          </div>
          <span class="badge ${riskBadge}">${searchOut.risk.toUpperCase()} RISK</span>
        </div>
      </div>

      <div class="table-wrap" style="margin-top:14px">
        <table class="data-table">
          <thead>
            <tr>
              <th>Mark Name</th>
              <th>Class</th>
              <th>Match Type</th>
              <th>Status</th>
              <th>App # (Demo)</th>
            </tr>
          </thead>
          <tbody>
            ${searchOut.results.map((r) => `
              <tr>
                <td><strong>${esc(r.mark)}</strong><div class="small muted">${esc(r.owner)} • ${esc(r.city)}</div></td>
                <td>Class ${r.classCode}</td>
                <td>${esc(r.matchType)}</td>
                <td><span class="badge ${r.status === 'Registered' ? 'badge-danger' : r.status === 'Abandoned' ? 'badge-neutral' : 'badge-warning'}">${esc(r.status)}</span></td>
                <td class="small muted">${esc(r.appNo)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      ${renderNavButtons(step)}
    `;
  } else if (step === 5) {
    const recs = recommendClasses(f.businessDescription);
    body = `
      <h2>Choose Your Trademark Classes</h2>
      <p class="muted">India uses 45 Nice Classes—each class covers a specific category of goods or services. Describe what you sell and our AI helper will suggest the right classes.</p>

      <div class="subcard" style="margin-top:14px">
        <label class="field">
          <span><strong>Describe your products or services in plain English</strong></span>
          <textarea id="biz-desc-input" rows="3" placeholder="e.g., We sell organic skincare soaps online and run a beauty salon...">${esc(f.businessDescription)}</textarea>
        </label>
        <div class="chip-row" style="margin-top:8px">
          <span class="small muted">Try an example:</span>
          ${BUSINESS_PRESETS.map((p, i) => `
            <button type="button" class="chip-btn" data-preset-idx="${i}">${esc(p.label)}</button>
          `).join('')}
        </div>

        <div style="margin-top:14px">
          <div class="small" style="font-weight:600;margin-bottom:8px">${icon('sparkles', 14)} AI-Recommended Classes (Click to select/remove):</div>
          ${recs.length > 0 ? `
            <div class="grid-2">
              ${recs.map((r) => {
                const picked = f.selectedClasses.includes(r.code);
                return `
                  <button type="button" class="rec-card ${picked ? 'selected' : ''}" data-toggle-class="${r.code}">
                    <div class="row-between">
                      <strong>Class ${r.code}: ${esc(r.name)}</strong>
                      <span class="badge ${picked ? 'badge-success' : 'badge-neutral'}">${picked ? 'Selected ✓' : '+ Add'}</span>
                    </div>
                    <p class="small muted" style="margin-top:4px">${esc(r.plainDesc)}</p>
                    <p class="small" style="margin-top:4px;color:var(--primary)">${esc(r.reason)}</p>
                  </button>
                `;
              }).join('')}
            </div>
          ` : `<p class="small muted">Type a few words about what you sell above (e.g., "clothing", "restaurant", "mobile app", "skincare").</p>`}
        </div>
      </div>

      <div style="margin-top:16px">
        <div class="row-between" style="margin-bottom:8px">
          <strong>All Popular Indian SME Classes</strong>
          <span class="badge badge-indigo">${f.selectedClasses.length} selected • Govt Fee: ${inr(fees.govtTotal)}</span>
        </div>
        <div class="class-grid">
          ${NICE_CLASSES.map((c) => {
            const checked = f.selectedClasses.includes(c.code);
            return `
              <label class="class-item ${checked ? 'selected' : ''}">
                <input type="checkbox" data-toggle-class="${c.code}" ${checked ? 'checked' : ''} />
                <div>
                  <strong>Class ${c.code} — ${esc(c.name)}</strong>
                  <div class="small muted">${esc(c.plainDesc)}</div>
                </div>
              </label>
            `;
          }).join('')}
        </div>
      </div>
      ${renderNavButtons(step, 'Save & Continue', f.selectedClasses.length === 0)}
    `;
  } else if (step === 6) {
    body = `
      <h2>Are you already using this trademark?</h2>
      <p class="muted">IP India asks whether you are planning to launch soon or have already been selling under this brand.</p>

      <div class="grid-2" style="margin-top:16px">
        <label class="select-card ${f.useType === 'proposed' ? 'selected' : ''}">
          <input type="radio" name="useType" value="proposed" ${f.useType === 'proposed' ? 'checked' : ''} />
          <strong>Proposed to be Used</strong>
          <p class="small muted" style="margin-top:6px">I haven't launched yet, or I don't have old dated invoices/proof handy. Fastest and simplest to file.</p>
        </label>
        <label class="select-card ${f.useType === 'existing' ? 'selected' : ''}">
          <input type="radio" name="useType" value="existing" ${f.useType === 'existing' ? 'checked' : ''} />
          <strong>Already in Use (Prior Use)</strong>
          <p class="small muted" style="margin-top:6px">I have been selling under this brand and have bills/invoices/social proof from an earlier date.</p>
        </label>
      </div>

      ${f.useType === 'existing' ? `
        <div class="subcard" style="margin-top:16px">
          <label class="field" style="max-width:300px">
            <span>Date of First Use in India</span>
            <input type="date" data-field="firstUseDate" value="${esc(f.firstUseDate)}" />
          </label>
          <p class="small muted" style="margin-top:8px">
            ${icon('info', 14)} Under Trade Marks Rules, 2017, claiming an earlier date requires a signed <strong>User Affidavit</strong> plus supporting proof (invoices, packaging, website screenshots) on the next step.
          </p>
        </div>
      ` : ''}
      ${renderNavButtons(step)}
    `;
  } else if (step === 7) {
    const reqKeys = ['identity', 'poa'];
    if (f.hasMsmeOrStartup) reqKeys.push('msme');
    if (f.useType === 'existing') reqKeys.push('affidavit');

    body = `
      <h2>Upload Supporting Documents</h2>
      <p class="muted">Attach clear PDF/JPG files, or use the quick demo buttons to simulate verification and error handling.</p>

      <div class="form-stack" style="margin-top:16px">
        ${reqKeys.map((key) => {
          const doc = f.documents[key];
          return `
            <div class="doc-row ${doc.status === 'error' ? 'doc-error' : doc.status === 'verified' ? 'doc-ok' : ''}">
              <div style="flex:1">
                <div class="row-gap">
                  <strong>${esc(doc.label)}</strong>
                  ${doc.status === 'verified' ? `<span class="badge badge-success">${icon('check', 12)} Verified</span>` : ''}
                  ${doc.status === 'error' ? `<span class="badge badge-danger">${icon('alert', 12)} Validation Failed</span>` : ''}
                  ${doc.status === 'pending' ? `<span class="badge badge-neutral">Required</span>` : ''}
                </div>
                <div class="small muted" style="margin-top:4px">
                  ${doc.error ? `<span style="color:var(--danger)">${esc(doc.error)}</span>` : doc.fileName ? `Attached: ${esc(doc.fileName)}` : 'Accepts PDF, PNG, JPG under 5 MB (simulated check).'}
                </div>
              </div>
              <div class="doc-actions">
                <label class="btn btn-secondary btn-sm file-btn">
                  ${icon('upload', 14)} Choose File
                  <input type="file" data-doc-upload="${key}" hidden />
                </label>
                <button type="button" class="btn btn-ghost btn-sm" data-doc-sample="${key}">Attach Sample</button>
                <button type="button" class="btn btn-ghost btn-sm" data-doc-fail="${key}" title="Test validation error">Test Error</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
      ${renderNavButtons(step)}
    `;
  } else if (step === 8) {
    const typeObj = TRADEMARK_TYPES.find((t) => t.id === f.trademarkType);
    const appObj = APPLICANT_TYPES.find((a) => a.id === f.applicantType);
    const markDisplay = f.markName || f.sloganText || f.logoName || 'Logo Mark';

    body = `
      <h2>Review Your Application</h2>
      <p class="muted">Verify every detail before proceeding to simulated payment. Click <strong>Edit</strong> on any section to make changes.</p>

      <div class="grid-2" style="margin-top:16px">
        <div class="subcard">
          <div class="row-between"><strong>Trademark Details</strong><button type="button" class="btn btn-ghost btn-sm" data-goto-step="3">${icon('edit', 14)} Edit</button></div>
          <dl class="summary-list">
            <div><dt>Type</dt><dd>${esc(typeObj?.label)}</dd></div>
            <div><dt>Mark</dt><dd><strong>${esc(markDisplay)}</strong></dd></div>
            <div><dt>Usage</dt><dd>${f.useType === 'existing' ? `In use since ${esc(f.firstUseDate)}` : 'Proposed to be used'}</dd></div>
          </dl>
          ${f.logoDataUrl ? `<img src="${f.logoDataUrl}" alt="Logo" class="review-logo" />` : ''}
        </div>

        <div class="subcard">
          <div class="row-between"><strong>Applicant Details</strong><button type="button" class="btn btn-ghost btn-sm" data-goto-step="2">${icon('edit', 14)} Edit</button></div>
          <dl class="summary-list">
            <div><dt>Category</dt><dd>${esc(appObj?.label)}</dd></div>
            <div><dt>Name</dt><dd>${esc(f.applicantName)} ${f.tradeName ? `(${esc(f.tradeName)})` : ''}</dd></div>
            <div><dt>MSME / Startup</dt><dd>${f.hasMsmeOrStartup ? 'Yes (50% Govt Concession)' : 'No / Not Applicable'}</dd></div>
            <div><dt>Address</dt><dd>${esc(f.address)}, ${esc(f.state)}</dd></div>
          </dl>
        </div>

        <div class="subcard">
          <div class="row-between"><strong>Selected Classes (${f.selectedClasses.length})</strong><button type="button" class="btn btn-ghost btn-sm" data-goto-step="5">${icon('edit', 14)} Edit</button></div>
          <div class="chip-row" style="margin-top:10px">
            ${f.selectedClasses.map((code) => {
              const c = NICE_CLASSES.find((x) => x.code === code);
              return `<span class="pill pill-indigo">Class ${code}: ${esc(c?.name || '')}</span>`;
            }).join('')}
          </div>
        </div>

        <div class="subcard">
          <div class="row-between"><strong>Documents &amp; Fee Estimate</strong><button type="button" class="btn btn-ghost btn-sm" data-goto-step="7">${icon('edit', 14)} Edit</button></div>
          <p class="small muted" style="margin-top:8px">
            ${Object.values(f.documents).filter((d) => d.uploaded).length} document(s) attached &amp; verified.
          </p>
          <p style="margin-top:8px"><strong>Estimated Total: ${inr(fees.grandTotal)}</strong> <span class="small muted">(incl. Govt fee ${inr(fees.govtTotal)})</span></p>
        </div>
      </div>
      ${renderNavButtons(step, 'Continue to Lawyer Check')}
    `;
  } else if (step === 9) {
    const markDisplay = f.markName || f.sloganText || f.logoName || 'My Brand Mark';
    body = `
      <h2>Lawyer Conflict &amp; Availability Check</h2>
      <p class="muted">Before you pay full government fees, an actual IP lawyer reviews your application and checks if any existing trademarks or patents share the same name.</p>
      <div class="demo-banner">${icon('lock', 15)} <strong>Anti-Misuse Token (${inr(TOKEN_CHECK_FEE)}):</strong> A small token deposit reserves lawyer time and is <strong>100% adjusted</strong> into your final payment on the next step.</div>

      ${!f.tokenPaid ? `
        <div class="grid-2" style="margin-top:16px">
          <div class="subcard">
            <strong>What the lawyer checks for "${esc(markDisplay)}"</strong>
            <ul class="check-list">
              <li>${icon('check', 15)} Existing trademarks &amp; phonetic lookalikes in IP India</li>
              <li>${icon('check', 15)} Existing patents / registered brand names with the same name</li>
              <li>${icon('check', 15)} Class accuracy (${f.selectedClasses.map((c) => `Class ${c}`).join(', ')}) &amp; document readiness</li>
            </ul>
          </div>
          <div class="subcard">
            <strong>Token Deposit (Simulated)</strong>
            <div class="fee-rows">
              <div><span>Lawyer Pre-Filing Conflict Check</span><span>${inr(TOKEN_CHECK_FEE)}</span></div>
              <div><span>Adjusted at Final Checkout</span><span style="color:var(--success)">− ${inr(TOKEN_CHECK_FEE)}</span></div>
              <div class="fee-total"><span>Token Payable Now (Demo)</span><span>${inr(TOKEN_CHECK_FEE)}</span></div>
            </div>
            <button type="button" class="btn btn-primary btn-lg" id="btn-pay-token" style="width:100%;margin-top:14px">
              Pay ${inr(TOKEN_CHECK_FEE)} Token &amp; Request Lawyer Check ${icon('arrowRight', 16)}
            </button>
          </div>
        </div>
      ` : `
        <div class="subcard" style="margin-top:16px">
          <div class="row-between">
            <div>
              <strong>Token Paid (${inr(TOKEN_CHECK_FEE)} • Ref: ${esc(f.tokenRef)})</strong>
              <div class="small muted">This ${inr(TOKEN_CHECK_FEE)} will be deducted from your final amount on the next step.</div>
            </div>
            <span class="badge ${f.lawyerCheckStatus === 'cleared' ? 'badge-success' : f.lawyerCheckStatus === 'conflict_found' ? 'badge-danger' : 'badge-warning'}">
              ${f.lawyerCheckStatus === 'cleared' ? 'Cleared by Lawyer ✓' : f.lawyerCheckStatus === 'conflict_found' ? 'Conflict Flagged' : 'Lawyer Reviewing...'}
            </span>
          </div>

          <div class="callout ${f.lawyerCheckStatus === 'cleared' ? 'callout-success' : f.lawyerCheckStatus === 'conflict_found' ? 'callout-danger' : 'callout-info'}" style="margin-top:14px">
            ${icon(f.lawyerCheckStatus === 'cleared' ? 'check' : f.lawyerCheckStatus === 'conflict_found' ? 'alert' : 'clock', 18)}
            <div>
              <strong>${
                f.lawyerCheckStatus === 'cleared'
                  ? `All Clear: No blocking patent or trademark conflict found for "${esc(markDisplay)}"`
                  : f.lawyerCheckStatus === 'conflict_found'
                    ? `Conflict Found: Existing registered brand/patent matches "${esc(markDisplay)}"`
                    : `Assigned to Adv. Meera Deshmukh (IP Attorney) — Demo`
              }</strong>
              <p class="small muted" style="margin-top:4px">${esc(f.lawyerNotes)}</p>
              ${f.lawyerCheckStatus === 'conflict_found' ? `
                <div class="row-gap" style="margin-top:10px">
                  <button type="button" class="btn btn-secondary btn-sm" data-goto-step="3">${icon('edit', 14)} Change Brand Name</button>
                  <button type="button" class="btn btn-secondary btn-sm" data-goto-step="5">${icon('edit', 14)} Adjust Classes</button>
                </div>
              ` : ''}
            </div>
          </div>

          <div class="row-gap" style="margin-top:14px">
            <span class="small muted">Prototype Demo Controls:</span>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-sim-lawyer-clear">Simulate Lawyer Clearance</button>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-sim-lawyer-conflict">Simulate Conflict Found</button>
          </div>
        </div>
      `}

      ${renderNavButtons(step, 'Proceed to Final Payment', f.lawyerCheckStatus !== 'cleared')}
    `;
  } else if (step === 10) {
    if (!f.paymentDone) {
      body = `
        <h2>Final Fee &amp; Simulated Payment</h2>
        <p class="muted">Your ${inr(TOKEN_CHECK_FEE)} lawyer check token is adjusted below. No real money is charged.</p>
        <div class="demo-banner">${icon('lock', 15)} <strong>Simulated Payment Gateway:</strong> Click "Pay &amp; File TM-A (Demo)" to test instant filing without a real card or UPI.</div>

        <div class="grid-2" style="margin-top:16px">
          <div class="subcard">
            <strong>Fee Breakdown</strong>
            <div class="fee-rows">
              <div><span>Govt Fee (${fees.classCount} class × ${inr(fees.govtPerClass)})</span><span>${inr(fees.govtTotal)}</span></div>
              <div class="small muted" style="margin-top:-4px;margin-bottom:6px">${esc(fees.tierLabel)}</div>
              <div><span>Platform Filing &amp; Attorney Review (Demo)</span><span>${inr(fees.serviceFee)}</span></div>
              <div><span>GST (18% on platform fee)</span><span>${inr(fees.gst)}</span></div>
              ${fees.tokenAdjusted ? `<div style="color:var(--success)"><span>Less: Lawyer Check Token Paid</span><span>− ${inr(fees.tokenAdjusted)}</span></div>` : ''}
              <div class="fee-total"><span>Final Balance Payable (Simulated)</span><span>${inr(fees.netPayable)}</span></div>
            </div>
          </div>

          <div class="subcard">
            <strong>Select Payment Method (Demo)</strong>
            <div class="form-stack" style="margin-top:10px">
              ${[
                { id: 'upi', label: 'UPI (GPay / PhonePe / Paytm) — Simulated' },
                { id: 'netbanking', label: 'NetBanking (HDFC / SBI / ICICI) — Simulated' },
                { id: 'card', label: 'Credit / Debit Card — Simulated' },
              ].map((m) => `
                <label class="select-card compact ${f.paymentMethod === m.id ? 'selected' : ''}">
                  <input type="radio" name="paymentMethod" value="${m.id}" ${f.paymentMethod === m.id ? 'checked' : ''} />
                  <span>${m.label}</span>
                </label>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="wizard-nav">
          <button type="button" class="btn btn-ghost" data-wizard-prev>${icon('arrowLeft', 16)} Back to Lawyer Check</button>
          <button type="button" class="btn btn-primary btn-lg" id="btn-pay-and-file">
            Pay ${inr(fees.netPayable)} &amp; File Form TM-A (Demo) ${icon('arrowRight', 16)}
          </button>
        </div>
      `;
    } else {
      const app = state.application;
      body = `
        <div class="success-hero">
          <div class="success-icon">${icon('check', 30)}</div>
          <span class="badge badge-success">Simulated TM-A Filing Complete</span>
          <h2 style="margin-top:10px">Application Submitted &amp; Number Generated!</h2>
          <p class="muted">You can now use the <strong>™</strong> symbol next to <strong>${esc(app.markName)}</strong> while IP India reviews your application.</p>
        </div>

        <div class="receipt-box">
          <div class="row-between">
            <div>
              <div class="small muted">Illustrative Application Number</div>
              <div class="app-num-big">${esc(app.appNumber)}</div>
            </div>
            <span class="badge badge-indigo">DEMO RECEIPT</span>
          </div>
          <dl class="summary-list cols-2" style="margin-top:14px">
            <div><dt>Trademark</dt><dd>${esc(app.markName)}</dd></div>
            <div><dt>Filing Date</dt><dd>${esc(app.filedDate)}</dd></div>
            <div><dt>Applicant</dt><dd>${esc(app.applicantName)}</dd></div>
            <div><dt>Classes</dt><dd>${app.selectedClasses.map((c) => `Class ${c}`).join(', ')}</dd></div>
            <div><dt>Payment Ref (Demo)</dt><dd>${esc(f.paymentRef)}</dd></div>
            <div><dt>Balance Paid (Demo)</dt><dd>${inr(fees.netPayable)}${fees.tokenAdjusted ? ` (+ ${inr(fees.tokenAdjusted)} token)` : ''}</dd></div>
          </dl>
          <p class="small muted" style="margin-top:12px">
            Note: This is an illustrative acknowledgement receipt for prototype demonstration. Registration is subject to IP India examination and not guaranteed.
          </p>
        </div>

        <div class="wizard-nav">
          <button type="button" class="btn btn-secondary" id="btn-print-receipt">${icon('file', 16)} Print / Save Receipt</button>
          <button type="button" class="btn btn-primary btn-lg" data-route="dashboard">
            Open Application Tracking Dashboard ${icon('arrowRight', 16)}
          </button>
        </div>
      `;
    }
  }

  return `
    <div class="wizard-wrap">
      ${renderStepper(step, state.lastSavedAt)}
      <div class="card wizard-card">
        ${body}
      </div>
    </div>
  `;
}
