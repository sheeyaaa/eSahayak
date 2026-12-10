import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LIFECYCLE_STAGES,
  TOKEN_CHECK_FEE,
  calculateFees,
  recommendClasses,
  searchIllustrativeMarks,
} from '../src/data.js';
import {
  advanceApplicationStage,
  applyScenarioToApplication,
  createInitialState,
  submitWizardToApplication,
} from '../src/state.js';
import { SAMPLE_SCENARIOS } from '../src/data.js';
import { renderAuthView, renderExplainerView, renderHomeView } from '../src/views/home.js';
import { renderWizardView } from '../src/views/wizard.js';
import { renderDashboardView } from '../src/views/dashboard.js';

test('calculateFees applies 50% concession for individuals and MSME companies', () => {
  const indiv = calculateFees({ applicantType: 'individual', hasMsmeOrStartup: false, classCount: 2 });
  assert.equal(indiv.govtPerClass, 4500);
  assert.equal(indiv.govtTotal, 9000);

  const corpNoMsme = calculateFees({ applicantType: 'company', hasMsmeOrStartup: false, classCount: 2 });
  assert.equal(corpNoMsme.govtPerClass, 9000);
  assert.equal(corpNoMsme.govtTotal, 18000);

  const corpMsme = calculateFees({ applicantType: 'company', hasMsmeOrStartup: true, classCount: 2, tokenPaid: true });
  assert.equal(corpMsme.govtPerClass, 4500);
  assert.equal(corpMsme.govtTotal, 9000);
  assert.equal(corpMsme.tokenAdjusted, TOKEN_CHECK_FEE);
  assert.equal(corpMsme.netPayable, corpMsme.grandTotal - TOKEN_CHECK_FEE);
});

test('recommendClasses maps plain business descriptions to relevant Nice classes', () => {
  const skincare = recommendClasses('We sell herbal skincare soaps online and run a beauty salon.');
  const codes = skincare.map((r) => r.code);
  assert.ok(codes.includes(3));
  assert.ok(codes.includes(44));
  assert.ok(codes.includes(35));
});

test('searchIllustrativeMarks detects exact, similar, and fallback marks', () => {
  const exact = searchIllustrativeMarks('KISANFRESH');
  assert.equal(exact.risk, 'high');
  assert.equal(exact.results[0].matchType, 'Exact Match');

  const similar = searchIllustrativeMarks('ChaiCraft');
  assert.equal(similar.risk, 'moderate');
  assert.ok(similar.results.length > 0);
});

test('lifecycle has 10 Indian trademark stages and scenario transitions update state', () => {
  assert.equal(LIFECYCLE_STAGES.length, 10);

  const init = createInitialState();
  const filed = submitWizardToApplication(init);
  assert.match(filed.application.appNumber, /^DEMO-\d{7}$/);

  const objected = applyScenarioToApplication(filed.application, 'objection_received');
  assert.equal(objected.actionRequired?.type, 'objection_reply');

  const replied = advanceApplicationStage(objected);
  assert.equal(replied.scenarioId, 'response_submitted');

  const registered = applyScenarioToApplication(replied, 'registered');
  assert.equal(registered.currentStageIndex, 9);
});

test('all views, wizard steps (1..10), lawyer check states, and dashboard scenarios render cleanly without throwing', () => {
  const s = createInitialState();
  const homeHtml = renderHomeView(s);
  assert.ok(homeHtml.includes('Register Your Trademark'));
  assert.ok(homeHtml.includes('95%'));
  assert.ok(homeHtml.includes('2–3 tries'));
  assert.ok(renderAuthView(s).includes('auth-form'));
  assert.ok(renderExplainerView().includes('What is a Trademark'));

  for (let step = 1; step <= 10; step += 1) {
    const html = renderWizardView({ ...s, wizardStep: step });
    assert.ok(html.length > 100, `Wizard step ${step} rendered empty`);
  }

  for (const status of ['pending_review', 'cleared', 'conflict_found']) {
    const html = renderWizardView({
      ...s,
      wizardStep: 9,
      form: { ...s.form, tokenPaid: true, tokenRef: 'DEMO-TOK-1', lawyerCheckStatus: status, lawyerNotes: 'Sample note' },
    });
    assert.ok(html.includes('DEMO-TOK-1'), `Lawyer check missing token ref for ${status}`);
  }

  const paid = submitWizardToApplication({
    ...s,
    form: { ...s.form, tokenPaid: true, lawyerCheckStatus: 'cleared', paymentDone: true, paymentRef: 'DEMO-1' },
  });
  assert.ok(renderWizardView({ ...paid, wizardStep: 10 }).includes(paid.application.appNumber));

  for (const sc of SAMPLE_SCENARIOS) {
    const updated = { ...paid, application: applyScenarioToApplication(paid.application, sc.id) };
    const dashHtml = renderDashboardView(updated);
    assert.ok(dashHtml.includes(sc.statusLabel), `Dashboard missing status for ${sc.id}`);
  }
});
