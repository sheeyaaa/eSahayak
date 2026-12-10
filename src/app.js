import { BUSINESS_PRESETS } from './data.js';
import {
  advanceApplicationStage,
  applyScenarioToApplication,
  clearPersistedState,
  createInitialState,
  loadPersistedState,
  savePersistedState,
  submitWizardToApplication,
} from './state.js';
import { renderAuthView, renderExplainerView, renderHomeView } from './views/home.js';
import { renderDashboardView } from './views/dashboard.js';
import { renderWizardView } from './views/wizard.js';
import { esc, makeSampleLogoSvgDataUrl } from './utils.js';

let state = loadPersistedState();

function nowStamp() {
  return new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
}

function updateState(updater, rerender = true) {
  state = typeof updater === 'function' ? updater(state) : { ...state, ...updater };
  state.lastSavedAt = nowStamp();
  savePersistedState(state);
  if (rerender) render();
}

function showToast(message, tone = 'info') {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = message;
  el.className = `toast show toast-${tone}`;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove('show'), 3200);
}

function openModal(title, bodyHtml) {
  const modal = document.getElementById('modal');
  const titleEl = document.getElementById('modal-title');
  const bodyEl = document.getElementById('modal-body');
  if (!modal || !titleEl || !bodyEl) return;
  titleEl.textContent = title;
  bodyEl.innerHTML = bodyHtml;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  const modal = document.getElementById('modal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

function renderNav() {
  const nav = document.getElementById('top-nav');
  if (!nav) return;
  const route = state.route;
  nav.innerHTML = `
    <button type="button" class="nav-link ${route === 'home' ? 'active' : ''}" data-route="home">Home</button>
    <button type="button" class="nav-link ${route === 'explainer' ? 'active' : ''}" data-route="explainer">Trademark Guide</button>
    <button type="button" class="nav-link ${route === 'wizard' ? 'active' : ''}" data-route="wizard">Register (${state.wizardStep}/10)</button>
    <button type="button" class="nav-link ${route === 'dashboard' ? 'active' : ''}" data-route="dashboard">Track Dashboard</button>
    <button type="button" class="btn btn-ghost btn-sm" id="btn-reset-demo" title="Reset sample data">Reset Demo</button>
  `;
}

function render() {
  renderNav();
  const root = document.getElementById('app-root');
  if (!root) return;

  if (state.route === 'home') root.innerHTML = renderHomeView(state);
  else if (state.route === 'auth') root.innerHTML = renderAuthView(state);
  else if (state.route === 'explainer') root.innerHTML = renderExplainerView(state);
  else if (state.route === 'wizard') root.innerHTML = renderWizardView(state);
  else if (state.route === 'dashboard') root.innerHTML = renderDashboardView(state);
  else root.innerHTML = renderHomeView(state);
}

function setFormField(field, value, rerender = false) {
  updateState((prev) => ({
    ...prev,
    form: { ...prev.form, [field]: value },
  }), rerender);
}

function attachDelegatedHandlers() {
  document.addEventListener('click', (e) => {
    const target = e.target;

    if (target.closest('[data-close-modal]') || target.id === 'modal') {
      closeModal();
      return;
    }

    const routeBtn = target.closest('[data-route]');
    if (routeBtn) {
      const nextRoute = routeBtn.getAttribute('data-route');
      updateState((prev) => ({ ...prev, route: nextRoute }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (target.closest('[data-action="start-journey"]')) {
      const next = state.user.loggedIn ? 'explainer' : 'auth';
      updateState((prev) => ({ ...prev, route: next }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (target.closest('[data-action="begin-wizard"]')) {
      updateState((prev) => ({ ...prev, route: 'wizard', wizardStep: 1 }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (target.closest('#btn-reset-demo')) {
      clearPersistedState();
      state = createInitialState();
      render();
      showToast('Demo data reset to fresh state.', 'info');
      return;
    }

    const gotoStep = target.closest('[data-goto-step]');
    if (gotoStep) {
      const stepNum = Number(gotoStep.getAttribute('data-goto-step'));
      if (stepNum === 10 && state.form.lawyerCheckStatus !== 'cleared') {
        updateState((prev) => ({ ...prev, route: 'wizard', wizardStep: 9 }));
        showToast('Complete the Lawyer Conflict Check before final payment.', 'warning');
      } else {
        updateState((prev) => ({ ...prev, route: 'wizard', wizardStep: stepNum }));
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (target.closest('[data-wizard-prev]')) {
      updateState((prev) => ({ ...prev, wizardStep: Math.max(1, prev.wizardStep - 1) }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (target.closest('[data-wizard-next]')) {
      updateState((prev) => ({ ...prev, wizardStep: Math.min(10, prev.wizardStep + 1) }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (target.closest('#btn-sample-logo')) {
      const dataUrl = makeSampleLogoSvgDataUrl(state.form.markName || 'ChaiCraft');
      updateState((prev) => ({
        ...prev,
        form: { ...prev.form, logoDataUrl: dataUrl, logoName: 'Sample_Brand_Logo.svg' },
      }));
      showToast('Sample logo generated and attached.', 'success');
      return;
    }

    if (target.closest('#btn-run-search')) {
      const input = document.getElementById('tm-search-input');
      const query = input ? input.value.trim() : '';
      updateState((prev) => ({
        ...prev,
        form: {
          ...prev.form,
          markName: prev.form.trademarkType === 'slogan' ? prev.form.markName : query,
          sloganText: prev.form.trademarkType === 'slogan' ? query : prev.form.sloganText,
          searchExecuted: true,
        },
      }));
      showToast(`Illustrative search updated for "${query}".`, 'info');
      return;
    }

    const presetBtn = target.closest('[data-preset-idx]');
    if (presetBtn) {
      const preset = BUSINESS_PRESETS[Number(presetBtn.getAttribute('data-preset-idx'))];
      if (preset) {
        setFormField('businessDescription', preset.text, true);
      }
      return;
    }

    const toggleClassBtn = target.closest('[data-toggle-class]');
    if (toggleClassBtn && toggleClassBtn.tagName === 'BUTTON') {
      const code = Number(toggleClassBtn.getAttribute('data-toggle-class'));
      updateState((prev) => {
        const exists = prev.form.selectedClasses.includes(code);
        const nextClasses = exists
          ? prev.form.selectedClasses.filter((c) => c !== code)
          : [...prev.form.selectedClasses, code].sort((a, b) => a - b);
        return { ...prev, form: { ...prev.form, selectedClasses: nextClasses } };
      });
      return;
    }

    const sampleDocBtn = target.closest('[data-doc-sample]');
    if (sampleDocBtn) {
      const key = sampleDocBtn.getAttribute('data-doc-sample');
      updateState((prev) => ({
        ...prev,
        form: {
          ...prev.form,
          documents: {
            ...prev.form.documents,
            [key]: {
              ...prev.form.documents[key],
              uploaded: true,
              fileName: `Sample_${key.toUpperCase()}_Verified.pdf`,
              status: 'verified',
              error: '',
            },
          },
        },
      }));
      showToast('Sample document passed simulated validation.', 'success');
      return;
    }

    const failDocBtn = target.closest('[data-doc-fail]');
    if (failDocBtn) {
      const key = failDocBtn.getAttribute('data-doc-fail');
      updateState((prev) => ({
        ...prev,
        form: {
          ...prev.form,
          documents: {
            ...prev.form.documents,
            [key]: {
              ...prev.form.documents[key],
              uploaded: false,
              fileName: 'blurry_scan_8MB.bmp',
              status: 'error',
              error: 'Simulated validation error: File exceeds 5 MB limit or unsupported .bmp format. Please upload PDF/PNG/JPG.',
            },
          },
        },
      }));
      showToast('Simulated document validation error shown.', 'warning');
      return;
    }

    if (target.closest('#btn-pay-token')) {
      const tokenRef = `DEMO-TOK-${Math.floor(100000 + Math.random() * 899999)}`;
      updateState((prev) => ({
        ...prev,
        form: {
          ...prev.form,
          tokenPaid: true,
          tokenRef,
          lawyerCheckStatus: 'pending_review',
          lawyerNotes: 'Lawyer is cross-checking IP India trademarks, business registries, and patent records for the same name. Use the demo buttons below to preview Clear vs Conflict results.',
        },
      }));
      showToast('Token paid (Demo). Lawyer conflict check started!', 'success');
      return;
    }

    if (target.closest('#btn-sim-lawyer-clear')) {
      updateState((prev) => ({
        ...prev,
        form: {
          ...prev.form,
          lawyerCheckStatus: 'cleared',
          lawyerNotes: 'Adv. Meera Deshmukh reviewed your submitted details and confirmed no identical blocking trademark or patent name conflict in your classes. Proceed to final payment with ₹499 adjusted.',
        },
      }));
      showToast('Lawyer cleared your brand! Proceed to final payment.', 'success');
      return;
    }

    if (target.closest('#btn-sim-lawyer-conflict')) {
      updateState((prev) => ({
        ...prev,
        form: {
          ...prev.form,
          lawyerCheckStatus: 'conflict_found',
          lawyerNotes: 'Adv. Meera Deshmukh found a closely matching registered trademark/patent name in overlapping goods. We recommend tweaking your brand name or adjusting classes before paying the full government fee.',
        },
      }));
      showToast('Conflict flagged by lawyer—review suggestion below.', 'warning');
      return;
    }

    if (target.closest('#btn-pay-and-file')) {
      const payRef = `DEMO-PAY-${Math.floor(100000 + Math.random() * 899999)}`;
      updateState((prev) => {
        const withPay = {
          ...prev,
          form: { ...prev.form, paymentDone: true, paymentRef: payRef },
        };
        return submitWizardToApplication(withPay);
      });
      showToast('Simulated payment & Form TM-A filing completed!', 'success');
      return;
    }

    if (target.closest('#btn-print-receipt')) {
      window.print();
      return;
    }

    const scenarioBtn = target.closest('[data-scenario]');
    if (scenarioBtn) {
      const scId = scenarioBtn.getAttribute('data-scenario');
      updateState((prev) => ({
        ...prev,
        application: applyScenarioToApplication(prev.application, scId),
      }));
      showToast('Simulated IP India status update applied.', 'info');
      return;
    }

    if (target.closest('#btn-advance-stage')) {
      updateState((prev) => ({
        ...prev,
        application: advanceApplicationStage(prev.application),
      }));
      showToast('Advanced to next illustrative lifecycle stage.', 'info');
      return;
    }

    const stageBtn = target.closest('[data-select-stage]');
    if (stageBtn) {
      const stageId = stageBtn.getAttribute('data-select-stage');
      updateState((prev) => ({
        ...prev,
        application: { ...prev.application, selectedStageId: stageId },
      }));
      return;
    }

    const actionBtn = target.closest('#btn-action-submit');
    if (actionBtn) {
      const type = actionBtn.getAttribute('data-action-type');
      if (type === 'objection_reply') {
        updateState((prev) => ({
          ...prev,
          application: applyScenarioToApplication(prev.application, 'response_submitted'),
        }));
        showToast('Examination Reply submitted! Status updated.', 'success');
      } else if (type === 'confirm_hearing') {
        updateState((prev) => ({
          ...prev,
          application: applyScenarioToApplication(prev.application, 'accepted_published'),
        }));
        showToast('Hearing attended & mark accepted for Journal publication (Demo)!', 'success');
      } else if (type === 'opposition_reply') {
        updateState((prev) => ({
          ...prev,
          application: applyScenarioToApplication(prev.application, 'registered'),
        }));
        showToast('Counter-statement filed & opposition resolved (Demo)!', 'success');
      }
      return;
    }

    const previewBtn = target.closest('[data-preview-doc]');
    if (previewBtn) {
      const docId = previewBtn.getAttribute('data-preview-doc');
      const allDocs = [...state.application.notices, ...state.application.extraDocs];
      const doc = allDocs.find((d) => d.id === docId);
      if (doc) {
        openModal(
          doc.previewTitle || doc.name,
          `
            <div class="demo-banner">Illustrative Document Preview — Prototype Demo Only</div>
            <p style="margin-top:12px"><strong>Document:</strong> ${esc(doc.name)}</p>
            <p class="small muted">Issued / Added: ${esc(doc.date)} • Category: ${esc(doc.kind)}</p>
            <div class="subcard" style="margin-top:12px">
              <p style="line-height:1.6">${esc(doc.previewBody)}</p>
              <p class="small muted" style="margin-top:10px">Application No: ${esc(state.application.appNumber)} | Brand: ${esc(state.application.markName)} | Applicant: ${esc(state.application.applicantName)}</p>
            </div>
          `,
        );
      }
    }
  });

  document.addEventListener('submit', (e) => {
    if (e.target.id === 'auth-form') {
      e.preventDefault();
      const fd = new FormData(e.target);
      updateState((prev) => ({
        ...prev,
        route: 'explainer',
        user: {
          loggedIn: true,
          name: String(fd.get('name') || prev.user.name),
          email: String(fd.get('email') || prev.user.email),
          phone: String(fd.get('phone') || prev.user.phone),
        },
        form: {
          ...prev.form,
          applicantName: String(fd.get('name') || prev.form.applicantName),
        },
      }));
      showToast('Signed in to demo workspace!', 'success');
    }
  });

  document.addEventListener('change', (e) => {
    const t = e.target;

    if (t.name === 'trademarkType' || t.name === 'applicantType' || t.name === 'useType' || t.name === 'paymentMethod') {
      setFormField(t.name, t.value, true);
      return;
    }

    if (t.id === 'msme-toggle') {
      setFormField('hasMsmeOrStartup', t.checked, true);
      return;
    }

    if (t.hasAttribute('data-field')) {
      setFormField(t.getAttribute('data-field'), t.value, false);
      return;
    }

    if (t.hasAttribute('data-toggle-class') && t.type === 'checkbox') {
      const code = Number(t.getAttribute('data-toggle-class'));
      updateState((prev) => {
        const exists = prev.form.selectedClasses.includes(code);
        const nextClasses = exists
          ? prev.form.selectedClasses.filter((c) => c !== code)
          : [...prev.form.selectedClasses, code].sort((a, b) => a - b);
        return { ...prev, form: { ...prev.form, selectedClasses: nextClasses } };
      });
      return;
    }

    if (t.id === 'logo-file-input' && t.files?.[0]) {
      const file = t.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        updateState((prev) => ({
          ...prev,
          form: { ...prev.form, logoName: file.name, logoDataUrl: String(reader.result || '') },
        }));
        showToast(`Logo "${file.name}" attached.`, 'success');
      };
      reader.readAsDataURL(file);
      return;
    }

    if (t.hasAttribute('data-doc-upload') && t.files?.[0]) {
      const key = t.getAttribute('data-doc-upload');
      const file = t.files[0];
      const tooBig = file.size > 5 * 1024 * 1024;
      updateState((prev) => ({
        ...prev,
        form: {
          ...prev.form,
          documents: {
            ...prev.form.documents,
            [key]: {
              ...prev.form.documents[key],
              uploaded: !tooBig,
              fileName: file.name,
              status: tooBig ? 'error' : 'verified',
              error: tooBig ? 'File exceeds 5 MB simulated limit.' : '',
            },
          },
        },
      }));
      showToast(tooBig ? 'File too large (>5MB).' : `${file.name} verified!`, tooBig ? 'warning' : 'success');
      return;
    }

    if (t.id === 'dash-extra-upload' && t.files?.[0]) {
      const file = t.files[0];
      const today = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
      updateState((prev) => ({
        ...prev,
        application: {
          ...prev.application,
          extraDocs: [
            ...prev.application.extraDocs,
            {
              id: `extra-${Date.now()}`,
              name: `Additional Proof (${file.name})`,
              date: today,
              kind: 'User Proof',
              previewTitle: 'Uploaded Supporting Proof',
              previewBody: `Uploaded "${file.name}" to strengthen your Examination / Opposition response.`,
            },
          ],
        },
      }));
      showToast(`Attached "${file.name}" to your response.`, 'success');
    }
  });

  document.addEventListener('input', (e) => {
    const t = e.target;
    if (t.id === 'biz-desc-input') {
      // Debounce lightweight rerender for live AI class recommendations
      clearTimeout(attachDelegatedHandlers._aiTimer);
      const val = t.value;
      attachDelegatedHandlers._aiTimer = setTimeout(() => {
        const selStart = t.selectionStart;
        setFormField('businessDescription', val, true);
        const nextEl = document.getElementById('biz-desc-input');
        if (nextEl) {
          nextEl.focus();
          nextEl.setSelectionRange(selStart, selStart);
        }
      }, 220);
    } else if (t.hasAttribute('data-field')) {
      setFormField(t.getAttribute('data-field'), t.value, false);
    }
  });
}

attachDelegatedHandlers();
render();
