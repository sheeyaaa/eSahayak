import { LIFECYCLE_STAGES, SAMPLE_SCENARIOS } from '../data.js';
import { icon } from '../icons.js';
import { esc } from '../utils.js';

function stageStatus(stage, idx, app) {
  if (app.completedStages.includes(stage.id)) return 'completed';
  if (app.skippedStages.includes(stage.id)) return 'skipped';
  if (idx === app.currentStageIndex) {
    return app.actionRequired ? 'action' : 'in_progress';
  }
  return 'pending';
}

function badgeClass(tone) {
  if (tone === 'success') return 'badge-success';
  if (tone === 'warning') return 'badge-warning';
  if (tone === 'danger') return 'badge-danger';
  return 'badge-indigo';
}

export function renderDashboardView(state) {
  const app = state.application;
  const activeStageId = app.selectedStageId || LIFECYCLE_STAGES[app.currentStageIndex]?.id || 'submitted';
  const activeStageIdx = LIFECYCLE_STAGES.findIndex((s) => s.id === activeStageId);
  const activeStage = LIFECYCLE_STAGES[activeStageIdx] || LIFECYCLE_STAGES[0];
  const activeState = stageStatus(activeStage, activeStageIdx, app);
  const isRegistered = app.scenarioId === 'registered';
  const allDocs = [...app.notices, ...app.extraDocs];

  return `
    <div class="dash-wrap">
      <div class="demo-bar">
        <div>
          <strong>${icon('sparkles', 15)} Simulate Government Updates &amp; Scenarios (Demo):</strong>
          <span class="small muted">Jump to any stage of the Indian trademark lifecycle to see how the platform keeps you informed.</span>
        </div>
        <div class="scenario-pills">
          ${SAMPLE_SCENARIOS.map((sc) => `
            <button type="button" class="scenario-btn ${app.scenarioId === sc.id ? 'active' : ''}" data-scenario="${sc.id}">
              ${esc(sc.label)}
            </button>
          `).join('')}
          <button type="button" class="btn btn-primary btn-sm" id="btn-advance-stage">Next Stage ${icon('arrowRight', 14)}</button>
        </div>
      </div>

      <div class="card dash-header-card">
        <div class="dash-header-grid">
          <div class="dash-brand">
            ${app.logoDataUrl
              ? `<img src="${app.logoDataUrl}" alt="Logo" class="dash-logo" />`
              : `<div class="brand-monogram lg">${esc((app.markName || 'TM').slice(0, 2).toUpperCase())}</div>`}
            <div>
              <div class="row-gap">
                <h1 style="margin:0">${esc(app.markName)} ${isRegistered ? '®' : '™'}</h1>
                <span class="badge ${badgeClass(app.badgeTone)}">${esc(app.badge)}</span>
              </div>
              <div class="muted small" style="margin-top:4px">
                Applicant: <strong>${esc(app.applicantName)}</strong> • Application No: <strong>${esc(app.appNumber)}</strong> (Demo)
              </div>
              <div class="chip-row" style="margin-top:8px">
                <span class="pill pill-slate">Filed: ${esc(app.filedDate)}</span>
                ${app.selectedClasses.map((c) => `<span class="pill pill-indigo">Class ${c}</span>`).join('')}
                <span class="pill pill-slate">${app.useType === 'existing' ? 'Prior Use Claimed' : 'Proposed Use'}</span>
              </div>
            </div>
          </div>

          <div class="dash-status-box">
            <div class="small muted">Current IP India Status (Illustrative)</div>
            <div style="font-size:1.05rem;font-weight:700;margin-top:2px">${esc(app.statusLabel)}</div>
            <p class="small muted" style="margin-top:6px">${esc(app.summary)}</p>
            ${app.deadline ? `<div class="deadline-pill">${icon('clock', 14)} ${esc(app.deadline)}</div>` : ''}
          </div>
        </div>

        ${app.actionRequired ? `
          <div class="action-banner">
            <div class="row-gap">
              ${icon('alert', 20)}
              <div>
                <strong>Action Required:</strong> ${esc(app.expectedAction)}
              </div>
            </div>
            <div class="row-gap">
              ${app.actionRequired.uploadLabel ? `
                <label class="btn btn-secondary btn-sm file-btn">
                  ${icon('upload', 14)} ${esc(app.actionRequired.uploadLabel)}
                  <input type="file" id="dash-extra-upload" hidden />
                </label>
              ` : ''}
              <button type="button" class="btn btn-primary btn-sm" id="btn-action-submit" data-action-type="${esc(app.actionRequired.type)}">
                ${esc(app.actionRequired.submitLabel)} ${icon('arrowRight', 14)}
              </button>
            </div>
          </div>
        ` : `
          <div class="next-action-strip">
            ${icon('info', 16)} <span><strong>Expected Next Action:</strong> ${esc(app.expectedAction)}</span>
          </div>
        `}
      </div>

      <div class="dash-main-grid">
        <div class="card">
          <div class="row-between" style="margin-bottom:12px">
            <div>
              <h2 style="margin:0">Registration Progress Timeline</h2>
              <p class="small muted">Click any of the 10 Indian trademark stages to read what happens in plain English.</p>
            </div>
          </div>

          <div class="timeline-list">
            ${LIFECYCLE_STAGES.map((stage, idx) => {
              const st = stageStatus(stage, idx, app);
              const selected = stage.id === activeStage.id;
              const statusText = st === 'completed' ? 'Completed' : st === 'action' ? 'Action Required' : st === 'in_progress' ? 'In Progress' : st === 'skipped' ? 'Not Needed' : 'Pending';
              return `
                <button type="button" class="timeline-node ${st} ${selected ? 'selected' : ''}" data-select-stage="${stage.id}">
                  <div class="tl-marker">
                    ${st === 'completed' ? icon('check', 14) : st === 'action' ? '!' : idx + 1}
                  </div>
                  <div class="tl-body">
                    <div class="row-between">
                      <strong>${esc(stage.title)}</strong>
                      <span class="badge ${st === 'completed' ? 'badge-success' : st === 'action' ? 'badge-warning' : st === 'in_progress' ? 'badge-indigo' : 'badge-neutral'}">${statusText}</span>
                    </div>
                    <div class="small muted">${esc(stage.shortDesc)} • <span style="opacity:.85">${esc(stage.timeline)}</span></div>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <div class="dash-side">
          <div class="card stage-detail-card">
            <div class="row-between">
              <span class="pill pill-indigo">Stage ${activeStageIdx + 1} of ${LIFECYCLE_STAGES.length}</span>
              <span class="small muted">Typical time: ${esc(activeStage.timeline)}</span>
            </div>
            <h3 style="margin-top:10px">${esc(activeStage.title)}</h3>
            <p class="small" style="margin-top:6px;line-height:1.55">${esc(activeStage.plainExplanation)}</p>
            <div class="subcard" style="margin-top:12px">
              <div class="small"><strong>What happens next?</strong></div>
              <p class="small muted" style="margin-top:4px">
                ${activeState === 'action' ? esc(app.expectedAction) : esc(activeStage.nextActionDefault)}
              </p>
            </div>
          </div>

          <div class="card">
            <div class="row-between" style="margin-bottom:10px">
              <h3 style="margin:0">${icon('bell', 16)} Alerts &amp; Notifications</h3>
              <span class="badge badge-neutral">${app.notifications.length}</span>
            </div>
            <div class="stack-sm">
              ${app.notifications.map((n) => `
                <div class="notif-item tone-${esc(n.tone)}">
                  <div class="row-between">
                    <strong>${esc(n.title)}</strong>
                    <span class="small muted">${esc(n.time)}</span>
                  </div>
                  <p class="small muted" style="margin-top:4px">${esc(n.body)}</p>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="card">
            <h3 style="margin:0 0 10px">${icon('file', 16)} Document Repository</h3>
            ${allDocs.length > 0 ? `
              <div class="stack-sm">
                ${allDocs.map((doc) => `
                  <div class="repo-row">
                    <div>
                      <strong class="small">${esc(doc.name)}</strong>
                      <div class="small muted">${esc(doc.kind)} • ${esc(doc.date)}</div>
                    </div>
                    <button type="button" class="btn btn-secondary btn-sm" data-preview-doc="${esc(doc.id)}">View</button>
                  </div>
                `).join('')}
              </div>
            ` : `<p class="small muted">No government notices issued yet. Uploaded files appear here once filed.</p>`}
          </div>

          <div class="card">
            <h3 style="margin:0 0 10px">${icon('clock', 16)} Application History</h3>
            <div class="history-list">
              ${app.history.map((h) => `
                <div class="history-item">
                  <div class="small muted">${esc(h.date)}</div>
                  <div><strong class="small">${esc(h.title)}</strong><div class="small muted">${esc(h.note)}</div></div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}
