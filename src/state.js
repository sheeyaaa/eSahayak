import { LIFECYCLE_STAGES, SAMPLE_SCENARIOS, calculateFees } from './data.js';

const STORAGE_KEY = 'esahayak_tm_prototype_v1';

export function createInitialState() {
  return {
    route: 'home', // 'home' | 'auth' | 'explainer' | 'wizard' | 'dashboard'
    wizardStep: 1, // 1..10 inside wizard
    lastSavedAt: null,
    user: {
      loggedIn: false,
      name: 'Aarav Sharma',
      email: 'aarav@chaicraft.in',
      phone: '+91 98765 43210',
    },
    form: {
      trademarkType: 'wordmark',
      applicantType: 'proprietorship',
      hasMsmeOrStartup: false,
      applicantName: 'Aarav Sharma',
      tradeName: 'ChaiCraft Foods',
      entityRegNo: '',
      pan: 'ABCDE1234F',
      address: '42, MG Road, Indiranagar, Bengaluru',
      state: 'Karnataka',
      markName: 'ChaiCraft',
      sloganText: '',
      logoName: '',
      logoDataUrl: '',
      logoDescription: '',
      searchExecuted: false,
      businessDescription: 'We run a cloud kitchen serving snacks and biryani, and also sell packaged masala chai online.',
      selectedClasses: [30, 43],
      useType: 'proposed', // 'proposed' | 'existing'
      firstUseDate: '2024-04-01',
      documents: {
        identity: { label: 'PAN / Identity Proof', uploaded: false, fileName: '', status: 'pending', error: '' },
        msme: { label: 'Udyam MSME / Startup DPIIT Certificate', uploaded: false, fileName: '', status: 'pending', error: '' },
        poa: { label: 'Power of Attorney (Form TM-48)', uploaded: true, fileName: 'TM-48_Auto_Generated_Draft.pdf', status: 'verified', error: '' },
        affidavit: { label: 'User Affidavit & Prior Use Invoices', uploaded: false, fileName: '', status: 'pending', error: '' },
      },
      tokenPaid: false,
      tokenRef: '',
      lawyerCheckStatus: 'not_started', // 'not_started' | 'pending_review' | 'cleared' | 'conflict_found'
      lawyerNotes: '',
      paymentMethod: 'upi',
      paymentDone: false,
      paymentRef: '',
    },
    application: createFiledApplicationFromDemo(),
  };
}

export function createFiledApplicationFromDemo() {
  const scenario = SAMPLE_SCENARIOS[0];
  return {
    isDemoDefault: true,
    appNumber: 'DEMO-6482910',
    filedDate: '15 Nov 2026',
    markName: 'ChaiCraft',
    trademarkType: 'wordmark',
    logoDataUrl: '',
    applicantName: 'Aarav Sharma (ChaiCraft Foods)',
    selectedClasses: [30, 43],
    useType: 'proposed',
    scenarioId: scenario.id,
    statusLabel: scenario.statusLabel,
    badge: scenario.badge,
    badgeTone: scenario.badgeTone,
    summary: scenario.summary,
    currentStageIndex: scenario.currentStageIndex,
    completedStages: [...scenario.completedStages],
    skippedStages: [...scenario.skippedStages],
    expectedAction: scenario.expectedAction,
    deadline: scenario.deadline || '',
    actionRequired: scenario.actionRequired ? { ...scenario.actionRequired } : null,
    selectedStageId: LIFECYCLE_STAGES[scenario.currentStageIndex].id,
    notifications: [...scenario.notifications],
    extraDocs: [],
    notices: [...scenario.notices],
    history: [
      { date: '15 Nov 2026', title: 'Form TM-A Filed & Fee Paid (Demo)', note: 'Application number DEMO-6482910 generated.' },
      { date: '28 Nov 2026', title: 'Formalities Check Passed', note: 'All basic particulars verified by Registry.' },
      { date: '05 Dec 2026', title: 'Marked for Examination', note: 'Assigned to Examiner queue.' },
    ],
  };
}

export function submitWizardToApplication(state) {
  const f = state.form;
  const fees = calculateFees({
    applicantType: f.applicantType,
    hasMsmeOrStartup: f.hasMsmeOrStartup,
    classCount: f.selectedClasses.length,
    tokenPaid: f.tokenPaid,
  });
  const rand7 = String(Math.floor(6100000 + Math.random() * 899999));
  const appNumber = `DEMO-${rand7}`;
  const today = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  const displayMark = f.markName.trim() || f.sloganText.trim() || f.logoName || 'My Brand Mark';
  const displayApplicant = f.tradeName.trim() && f.applicantType === 'proprietorship'
    ? `${f.applicantName} (${f.tradeName})`
    : f.applicantName || 'Demo Applicant';

  const uploadedDocs = Object.values(f.documents)
    .filter((d) => d.uploaded)
    .map((d, idx) => ({
      id: `user-doc-${idx}`,
      name: `${d.label} (${d.fileName})`,
      date: today,
      kind: 'Uploaded Document',
      previewTitle: d.label,
      previewBody: `Uploaded file "${d.fileName}" passed simulated format & size verification.`,
    }));

  const app = {
    isDemoDefault: false,
    appNumber,
    filedDate: today,
    markName: displayMark,
    trademarkType: f.trademarkType,
    logoDataUrl: f.logoDataUrl,
    applicantName: displayApplicant,
    selectedClasses: [...f.selectedClasses],
    useType: f.useType,
    scenarioId: 'fresh_filed',
    statusLabel: 'Application Number Generated (TM-A Filed)',
    badge: 'Filed ✓',
    badgeTone: 'success',
    summary: 'Your Form TM-A has been filed (Demo). You can now use the ™ symbol while Formalities Check begins.',
    currentStageIndex: 2,
    completedStages: ['submitted', 'number_generated'],
    skippedStages: [],
    expectedAction: 'IP India will run a Formalities Check in 1–3 weeks. Use the Scenario Switcher below to preview future stages!',
    deadline: '',
    actionRequired: null,
    selectedStageId: LIFECYCLE_STAGES[2].id,
    notifications: [
      { id: 'n-filed', title: `Application ${appNumber} Filed (Demo)`, time: 'Just now', tone: 'success', body: `Paid ₹${fees.netPayable.toLocaleString('en-IN')} balance${fees.tokenAdjusted ? ` (₹${fees.tokenAdjusted} token adjusted)` : ''} (simulated). Acknowledgement receipt is ready.` },
    ],
    extraDocs: uploadedDocs,
    notices: [
      {
        id: 'doc-tma-ack',
        name: `Form TM-A Acknowledgement Receipt (${appNumber})`,
        date: today,
        kind: 'Receipt',
        previewTitle: `TM-A Filing Acknowledgement — ${appNumber}`,
        previewBody: `Applicant: ${displayApplicant} | Mark: ${displayMark} | Classes: ${f.selectedClasses.join(', ')} | Total Fee: ₹${fees.grandTotal.toLocaleString('en-IN')}${fees.tokenAdjusted ? ` (Token ₹${fees.tokenAdjusted} adjusted, Balance ₹${fees.netPayable.toLocaleString('en-IN')})` : ''}.`,
      },
    ],
    history: [
      ...(f.lawyerCheckStatus === 'cleared'
        ? [{ date: today, title: 'Lawyer Conflict Check Cleared (Demo)', note: 'IP attorney verified no blocking existing trademarks/patents with the same name.' }]
        : []),
      { date: today, title: 'Payment Confirmed (Simulated)', note: `Ref ${f.paymentRef || 'DEMO-PAY-9012'} for ₹${fees.netPayable.toLocaleString('en-IN')}.` },
      { date: today, title: 'Form TM-A Submitted (Demo)', note: `Generated illustrative application number ${appNumber}.` },
      { date: today, title: 'Queued for Formalities Check', note: 'Waiting for initial Registry verification.' },
    ],
  };

  return { ...state, application: app };
}

export function applyScenarioToApplication(app, scenarioId) {
  const scenario = SAMPLE_SCENARIOS.find((s) => s.id === scenarioId);
  if (!scenario) return app;
  const today = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  return {
    ...app,
    scenarioId: scenario.id,
    statusLabel: scenario.statusLabel,
    badge: scenario.badge,
    badgeTone: scenario.badgeTone,
    summary: scenario.summary,
    currentStageIndex: scenario.currentStageIndex,
    completedStages: [...scenario.completedStages],
    skippedStages: [...scenario.skippedStages],
    expectedAction: scenario.expectedAction,
    deadline: scenario.deadline || '',
    actionRequired: scenario.actionRequired ? { ...scenario.actionRequired } : null,
    selectedStageId: LIFECYCLE_STAGES[scenario.currentStageIndex].id,
    notifications: [...scenario.notifications],
    notices: [
      ...app.notices.filter((n) => n.id === 'doc-tma-ack'),
      ...scenario.notices,
    ],
    history: [
      { date: today, title: `Simulated Update: ${scenario.label}`, note: scenario.summary },
      ...app.history.slice(0, 6),
    ],
  };
}

export function advanceApplicationStage(app) {
  const order = ['under_examination', 'objection_received', 'response_submitted', 'hearing_scheduled', 'accepted_published', 'registered'];
  const idx = order.indexOf(app.scenarioId);
  const nextId = idx === -1 ? order[0] : order[Math.min(idx + 1, order.length - 1)];
  return applyScenarioToApplication(app, nextId);
}

export function loadPersistedState() {
  try {
    if (typeof localStorage === 'undefined') return createInitialState();
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw);
    const base = createInitialState();
    return {
      ...base,
      ...parsed,
      user: { ...base.user, ...(parsed.user || {}) },
      form: {
        ...base.form,
        ...(parsed.form || {}),
        documents: { ...base.form.documents, ...(parsed.form?.documents || {}) },
      },
      application: { ...base.application, ...(parsed.application || {}) },
    };
  } catch {
    return createInitialState();
  }
}

export function savePersistedState(state) {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors in demo mode
  }
}

export function clearPersistedState() {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
