/* Homepage script: case study pages and the Game of Life hero. No dependencies. */
(function () {
  'use strict';

  var PROJECTS = [
    {
      id: 'fmcg', num: '01', title: 'IT business analysis internship at Gardenia',
      org: 'Gardenia Bakeries (Philippines), Inc., MIS department', year: '2026',
      role: 'IT business analyst and project management intern', confidential: true, terminal: false,
      tags: [],
      problem: 'The company’s internal quality audit still ran on paper and needed to move to a digital process. At the same time, two system changes were about to go live across the company’s nationwide distribution network and had to be tested first: an invoicing update for about 800 retail stores, and an Android upgrade for the delivery tablets.',
      contribution: 'I owned the audit project from the first requirements session to the first working version, so I did both the analysis and the build. On the other two projects I worked as a tester, running test cases and following each defect with the developers until it was fixed.',
      outcomeSummary: '',
      approach: [
        { label: 'Requirements and the spec', body: 'I ran requirements sessions with five to six people from two departments. I mapped how the audit worked on paper and how it should work once digital, using draw.io, and wrote the functional spec. I then went through it with the business users to confirm it before the build.' },
        { label: 'Building it', body: 'I configured the first version of the audit workflow in the company’s document management system and checked it against the spec. Separately, I rebuilt and extended the MIS department’s access request app in AppSheet and Google Sheets. It is built for the whole company, including visitors and outside parties, with a multi-stage approval process, an audit log that can’t be edited, and automatic email notifications.' },
        { label: 'Testing', body: 'I wrote and ran test cases in Excel and logged defects in Jira, working with the developers on each fix. This covered two projects: the invoicing update and the Android upgrade for the delivery tablets.' }
      ],
      outcomes: [
        'The audit process went from paper to a first working digital version, built from the spec I wrote. When my internship ended, I handed it over with user guides and documentation.',
        'I ran 1,184 test cases on the invoicing update for about 800 retail stores and followed 11 defects in Jira until each was fixed before release.',
        'I ran 235 test cases on the Android upgrade and caught a critical bug before rollout. It would have sent delivery trucks across the country back to the warehouse, an estimated ₱1 million or more per day in fuel and staff time, before counting spoiled bread.'
      ],
      stack: ['Requirements sessions', 'process mapping', 'functional specs', 'test case design', 'user acceptance testing', 'defect tracking', 'Jira', 'draw.io', 'AppSheet', 'Excel'],
      repoLink: null
    },
    {
      id: 'capstone', num: '02', title: 'Community reporting and response system',
      org: 'Capstone at Mapúa, designed around the Biñan City CDRRMO', year: '2025',
      role: 'Lead researcher and developer', confidential: false, terminal: false,
      tags: [],
      problem: 'At the Biñan City disaster risk office, incident reports came in only by phone or radio. There was no single place to see every open incident, no live coordination with responders, and no record of what happened afterwards.',
      contribution: 'I led a team of three. I ran the requirements work, set the system design and planned our sprints. I also wrote most of the code, with help from my two teammates.',
      outcomeSummary: '',
      approach: [
        { label: 'Requirements and planning', body: 'We used the CDRRMO as our model case and worked out how reports come in, who checks them and how responders get sent out. We split the build into one-week Scrum sprints in GitHub Projects. Each feature got its own branch and was reviewed by a teammate before it was merged.' },
        { label: 'Design and build', body: 'The system is three connected apps on one shared Supabase backend (PostgreSQL and PostGIS): a resident app for reporting incidents with GPS location and photos, a command center web portal where operators check reports, send responders and watch incidents on a live map, and a responder app for taking dispatches and updating their status. Before residents can send a report, they confirm their contact details and verify a government ID, which an operator then approves.' },
        { label: 'Security', body: 'Security was designed to follow the Data Privacy Act. Personal data is encrypted with AES-256, database rules limit what each role can see, every account signs in with multi-factor authentication, and every status change is logged under the operator who made it.' },
        { label: 'Testing', body: 'Testing ran in every sprint. The portal has 152 automated tests that cover 89% of its lines of code. When the build was done, we ran usability testing with 20 people using the System Usability Scale, then user acceptance testing with 65 people working through simulated incidents.' }
      ],
      outcomes: [
        'A working resident app, responder app and command center portal, taken from requirements to a finished build.',
        'Residents can report police, medical, fire and other incidents, and follow each report until it is resolved.',
        '152 automated tests covering 89% of the portal’s code.',
        'Usability testing with 20 people and user acceptance testing with 65.'
      ],
      stack: ['Requirements analysis', 'Scrum', 'GitHub Projects', 'user acceptance testing', 'Supabase', 'PostgreSQL', 'PostGIS', 'Next.js', 'React Native', 'Expo'],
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
