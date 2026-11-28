/* Homepage script: case study pages and the Game of Life hero. No dependencies. */
(function () {
  'use strict';

  var PROJECTS = [
    {
      id: 'fmcg', num: '01', title: 'Business Analysis & Project Management Internship',
      org: 'Gardenia Bakeries (Philippines), Inc., MIS Department', year: '2026',
      role: 'IT Business Analyst / Project Management Intern', confidential: true, terminal: false,
      tags: ['BA', 'PM', 'QA', 'Requirements', 'FSD', 'Process Mapping', 'Workflow Automation', 'Jira', 'draw.io', 'AppSheet', 'UAT', 'Defect Management'],
      problem: 'An internal quality-audit process was still manual and needed to be digitized. Separately, two production-bound system changes across a national distribution network needed full validation before go-live.',
      contribution: 'I owned the audit-workflow digitization from the first stakeholder session to the configured build, covering both the analysis and the delivery. On the two other projects I joined QA, running test cycles and working defects to closure with the developers.',
      outcomeSummary: 'Took an internal audit process from requirements to a working digital workflow, and validated a billing change for ~800 retail stores (1,000+ test cases) and an Android upgrade for hundreds of field devices, with release-blocking defects closed before go-live.',
      approach: [
        { label: 'Requirements & spec', body: 'Ran requirements-elicitation sessions with 5 to 6 stakeholders across two departments, mapped As-Is and To-Be process flows in draw.io, and authored the Functional Specification Document that became the agreed baseline for an ISO-aligned quality-audit workflow.' },
        { label: 'Build & delivery', body: 'Configured the digitized audit workflow in the company’s document management system, keeping it traceable back to the spec. Separately, rebuilt and extended the MIS department’s access request app in AppSheet and Google Sheets, with a multi-stage approval process, an audit log that cannot be edited, and automated email notifications.' },
        { label: 'QA track', body: 'Designed and executed test cases in Excel, tracked defects to closure in Jira, and worked with developers on fixes across two projects: an invoicing/billing reconfiguration and an Android OS upgrade for a field-delivery tablet application.' }
      ],
      outcomes: [
        'Delivered a digitized quality-audit workflow, from the first stakeholder session to the configured build, with the FSD as the agreed baseline.',
        'Validated a customer billing/invoicing reconfiguration impacting ~800 retail stores nationwide via 1,000+ test cases, tracking 11 defects to closure before release.',
        'Ran regression testing (235 test cases) on an Android OS upgrade deployed across hundreds of field devices nationally, catching a critical blocking defect that kept a faulty release out of production logistics.'
      ],
      stack: ['Business Analysis', 'Project Management', 'Requirements Elicitation', 'FSD', 'As-Is/To-Be Mapping', 'AppSheet', 'Jira', 'draw.io', 'Excel', 'UAT', 'Defect Management'],
      repoLink: null
    },
    {
      id: 'capstone', num: '02', title: 'Community-Based Reporting & Response System',
      org: 'Capstone, designed around the Biñan City CDRRMO', year: '2025',
      role: 'Lead Researcher & Developer', confidential: false, terminal: false,
      tags: ['BA', 'PM', 'Requirements', 'Agile/Scrum', 'UAT', 'System Architecture', 'Mobile', 'Web Portal', 'AES-256/RBAC/MFA', 'Civic Tech', 'Security'],
      problem: 'The Biñan City CDRRMO relied on manual, verbal-only incident-reporting workflows with no real-time coordination and no data trail.',
      contribution: 'I led our three-person team. I ran requirements analysis and stakeholder validation, set the system architecture, and coordinated development through one-week sprints, while writing the applications myself.',
      outcomeSummary: 'A three-app incident reporting and dispatch system, designed and built as an alternative to a manual, verbal-only workflow, planned in one-week sprints and checked through usability testing (20 participants) and UAT (65 participants).',
      approach: [
        { label: 'Requirements & planning', body: 'Worked out the requirements with the CDRRMO as the model case: how reports come in, who validates them, and how responders get dispatched. Broke the build into one-week Agile Scrum sprints tracked in GitHub Projects, with feature branches and peer-reviewed pull requests.' },
        { label: 'Architecture & build', body: 'Designed and built a four-layer modular system: a mobile app for geotagged incident reporting and real-time responder coordination; a responder interface; and a centralized web administrative portal for incident validation, resource dispatching, and geographic data analytics. Security follows the Data Privacy Act (AES-256/SSL encryption, role-based access control, MFA).' },
        { label: 'Testing & acceptance', body: 'Testing ran inside every sprint: unit, integration, end-to-end, load, and security scans. The finished system then went through usability testing with 20 participants on the System Usability Scale, and User Acceptance Testing with 65 participants working through simulated scenarios.' }
      ],
      outcomes: [
        'Took the system from requirements and architecture to a working mobile app, responder interface, and web portal.',
        'Kept a three-person team on one-week sprints, tracked in GitHub Projects, with peer review before each merge.',
        'Ran usability testing (20 participants, SUS) and UAT (65 participants) on the finished build.',
        'Built in a DPA-compliant security framework (AES-256/SSL, RBAC, MFA) from the start.'
      ],
      stack: ['Requirements Analysis', 'Stakeholder Management', 'Agile/Scrum', 'GitHub Projects', 'UAT', 'System Architecture', 'Mobile Development', 'Web Portal', 'AES-256 / RBAC / MFA'],
      repoLink: null
    },
    {
      id: 'parking', num: '04', title: 'IoT-Based Smart Parking System',
      org: 'Academic, hardware build', year: '2024',
      role: 'Hardware Lead & Full-Stack Developer', confidential: false, terminal: false,
      tags: ['IoT', 'Arduino', 'Wemos R1', 'RFID', 'Next.js', 'Supabase', 'PostgreSQL', 'Full-stack'],
      problem: 'Manual parking management with no automated access control and no real-time occupancy data.',
      contribution: 'I led the hardware and built the full stack, from the microcontroller firmware through the database to the monitoring dashboard. It is the kind of build that lets me follow a technical team closely when I write the requirements for one.',
      outcomeSummary: 'A working access-control system spanning microcontrollers, sensors, a real-time database, and a remote dashboard.',
      approach: [
        { label: 'Hardware', body: 'Arduino + Wemos R1 microcontrollers interfacing with RFID sensors for gate access control.' },
        { label: 'Backend & dashboard', body: 'A Supabase/PostgreSQL backend handling real-time logs, automated timestamping and duration calculations, with a Next.js dashboard for remote monitoring and status reporting.' }
      ],
      outcomes: [
        'Automated gate access via RFID, replacing manual control.',
        'Captured real-time entry/exit logs with automatic timestamping and duration calculation.',
        'Surfaced live occupancy and status through a remote Next.js dashboard.'
      ],
      stack: ['IoT', 'Arduino', 'Wemos R1', 'RFID', 'Next.js', 'Supabase', 'PostgreSQL'],
      repoLink: 'https://github.com/apajuan'
    },
    {
      id: 'bettergov', num: '05', title: 'BetterGov.ph, Calamba City Portal',
      org: 'Open-source civic tech', year: '2025 to 2026',
      role: 'Open-source contributor', confidential: false, terminal: false,
      tags: ['Civic Tech', 'Open Source', 'Front-end', 'Public Sector', 'Philippine LGU'],
      problem: 'Philippine local government units often lack a clean, consistent transparency presence. BetterGov.ph is a community-run answer to that, and the Calamba City portal needed to be built and themed from the project template.',
      contribution: 'I contribute front-end implementation work to the open-source project, building out the Calamba City portal and theming it to the city’s official branding (Gold, Red, Blue, Grey, White).',
      outcomeSummary: 'Front-end implementation and theming for an LGU transparency portal, contributed to a community-maintained open-source project.',
      approach: [
        { label: 'Implementation', body: 'Built the Calamba City portal out from the shared project template, implementing pages and components in the front-end stack.' },
        { label: 'Theming', body: 'Applied the city’s official brand palette (Gold, Red, Blue, Grey, and White) consistently across the portal.' }
      ],
      outcomes: [
        'Contributed front-end work to a live, community-maintained civic-tech project.',
        'Themed the portal to Calamba City’s official branding.',
        'Did it because Philippine governance and transparency matter to me. This is the kind of work I want more of.'
      ],
      stack: ['Civic Tech', 'Open Source', 'Front-end', 'Philippine LGU', 'Public-sector Transparency'],
      repoLink: 'https://github.com/apajuan'
    }
  ];

  var BY_ID = {};
  PROJECTS.forEach(function (p) { BY_ID[p.id] = p; });

  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  /* ---------- case study overlay ---------- */
  var root = document.querySelector('[data-case-root]');
  var lastFocus = null;

  function closeCase() {
    root.innerHTML = '';
    document.body.style.overflow = '';
    if (lastFocus) { lastFocus.focus(); lastFocus = null; }
  }

  function openCase(id) {
    var p = BY_ID[id];
    if (!p) return;
    lastFocus = document.activeElement;
    var approach = p.approach.map(function (b) {
      return '<h3>' + esc(b.label) + '</h3><p>' + esc(b.body) + '</p>';
    }).join('');
    var outcomes = p.outcomes.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('');
    root.innerHTML =
      '<div class="case" role="dialog" aria-modal="true" aria-label="' + esc(p.title) + ' case study">' +
        '<div class="case-bar"><div class="inner">' +
          '<button type="button" class="text-btn" data-close>Back to the page</button>' +
          '<a href="documents/Juan_Raphael_Dilag_Resume.pdf">Résumé (PDF)</a>' +
        '</div></div>' +
        '<article>' +
          '<h1>' + esc(p.title) + '</h1>' +
          '<p class="case-meta">' + esc(p.role) + ', ' + esc(p.org) + ', ' + esc(p.year) + '</p>' +
          (p.confidential ? '<p class="case-note">Some details are kept general because of an NDA.</p>' : '') +
          '<h2>The problem</h2><p>' + esc(p.problem) + '</p>' +
          '<h2>My role</h2><p>' + esc(p.contribution) + '</p>' +
          '<h2>How I did it</h2>' + approach +
          '<h2>What came of it</h2><ul>' + outcomes + '</ul>' +
          '<h2>Tools and methods</h2><p class="case-stack">' + esc(p.stack.join(', ')) + '</p>' +
          (p.repoLink ? '<p class="case-stack"><a href="' + esc(p.repoLink) + '">See my GitHub</a></p>' : '') +
        '</article>' +
      '</div>';
    document.body.style.overflow = 'hidden';
    var panel = root.querySelector('.case');
    panel.scrollTop = 0;
    panel.querySelector('[data-close]').focus();
  }

  document.addEventListener('click', function (ev) {
    var opener = ev.target.closest('[data-case]');
    if (opener) { openCase(opener.getAttribute('data-case')); return; }
    if (ev.target.closest('[data-close]')) closeCase();
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && root.firstChild) closeCase();
  });

  /* ---------- Game of Life hero ---------- */
  var life = document.querySelector('[data-life]');
  if (life) {
    var canvas = life.querySelector('canvas');
    var ctx = canvas.getContext('2d');
    var toggleBtn = life.querySelector('[data-life-toggle]');
    var reseedBtn = life.querySelector('[data-life-reseed]');
    var COLS = 72, ROWS = 18, GAP = 2;
    var ON = '#2B47D6', OFF = '#EEF0F5';
    var grid, gen = 0, timer = null;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function seed() {
      grid = new Uint8Array(COLS * ROWS);
      for (var i = 0; i < grid.length; i++) grid[i] = Math.random() < 0.24 ? 1 : 0;
      gen = 0;
    }

    function step() {
      var next = new Uint8Array(COLS * ROWS), alive = 0, changed = 0;
      for (var y = 0; y < ROWS; y++) {
        for (var x = 0; x < COLS; x++) {
          var n = 0;
          for (var dy = -1; dy <= 1; dy++) {
            for (var dx = -1; dx <= 1; dx++) {
              if (dx || dy) n += grid[((y + dy + ROWS) % ROWS) * COLS + ((x + dx + COLS) % COLS)];
            }
          }
          var i = y * COLS + x;
          var v = (n === 3 || (n === 2 && grid[i])) ? 1 : 0;
          next[i] = v; alive += v; if (v !== grid[i]) changed++;
        }
      }
      grid = next; gen++;
      if (alive < COLS * ROWS * 0.03 || changed < 3 || gen > 500) seed();
    }

    function draw() {
      var w = canvas.clientWidth || 1116;
      var dpr = window.devicePixelRatio || 1;
      var cell = (w - GAP) / COLS;
      var h = Math.round(cell * ROWS + GAP);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        canvas.style.height = h + 'px';
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = OFF;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = ON;
      var size = cell - GAP;
      for (var y = 0; y < ROWS; y++) {
        for (var x = 0; x < COLS; x++) {
          if (grid[y * COLS + x]) ctx.fillRect(GAP + x * cell, GAP + y * cell, size, size);
        }
      }
    }

    function play() {
      if (timer) return;
      timer = setInterval(function () { step(); draw(); }, 240);
      toggleBtn.textContent = 'Pause';
    }
    function pause() {
      clearInterval(timer); timer = null;
      toggleBtn.textContent = 'Play';
    }

    toggleBtn.addEventListener('click', function () { timer ? pause() : play(); });
    reseedBtn.addEventListener('click', function () { seed(); draw(); });
    window.addEventListener('resize', draw);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden && timer) { clearInterval(timer); timer = null; life.dataset.wasPlaying = '1'; }
      else if (!document.hidden && life.dataset.wasPlaying) { delete life.dataset.wasPlaying; play(); }
    });

    seed();
    draw();
    if (reduce) pause(); else play();
  }
})();
