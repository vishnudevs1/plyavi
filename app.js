/* Plyavi Residency */
(function () {
  'use strict';

  /*
   * Site settings. Fill these in before launch.
   * formEndpoint: any service that accepts a JSON POST (Formspree, Getform, a serverless function).
   * contactEmail: used for the email fallback when no endpoint is set.
   * nextCity: switches the hero chip to a live countdown, e.g.
   *   { name: 'Mumbai', event: 'Devcon', dayZero: '2027-11-03T09:00:00+05:30' }
   */
  const CONFIG = {
    formEndpoint: '',
    contactEmail: '',
    nextCity: null
  };

  const DAYS = [
    {
      n: '−07', label: 'Meet & listen', goal: 'Shared plan',
      title: 'Arrive early and walk the neighbourhood',
      summary: 'Seven days before the conference opens, local nonprofits and residents host city walks, so builders understand real daily constraints before writing a line of code.',
      plan: ['Neighbourhood visits and conversations with local partners.', 'Form small squads that mix local experts and engineers.', 'Group dinner. Agree a realistic goal for the week.']
    },
    {
      n: '−06', label: 'Simple design', goal: 'One clear user flow',
      title: 'Design for everyday phones',
      summary: 'Teams design around real constraints: older phones, patchy internet and local languages. Anything complicated hides behind familiar buttons and QR codes.',
      plan: ['Sketch phone screens with local partners; check legal and safety rules.', 'Decide which parts actually need public, verifiable records.', 'Team review: remove every piece of jargon.']
    },
    {
      n: '−05', label: 'Build the core', goal: 'Working prototype',
      title: 'Build the core of the tool',
      summary: 'A focused build day. Squads connect simple web screens to payouts, private voting or tamper-proof public logs, whichever the problem calls for.',
      plan: ['Build the core rules and automatic safety checks.', 'Connect mobile screens, local currency and offline support.', 'Short sync to clear blockers together.']
    },
    {
      n: '−04', label: 'Field test', goal: 'Real feedback',
      title: 'Test outside, with local people',
      summary: 'Halfway through the week, teams leave the studio and test with vendors, organisers and neighbours, on their own phones, in their own streets.',
      plan: ['Hands-on testing sessions with local translators.', 'Fix confusing wording, slow screens and real-world bugs.', 'Adjust the plan around what people actually struggled with.']
    },
    {
      n: '−03', label: 'Localise', goal: 'Ready in the local language',
      title: 'Translate and make it reliable',
      summary: 'Screens are translated, slow-connection fallbacks are added, and every flow that touches money or votes gets checked twice.',
      plan: ['Translate every screen; test on budget Android phones.', 'Security review and dry runs with partner teams.', 'Feature freeze, so the tool stays stable.']
    },
    {
      n: '−02', label: 'Hand-off', goal: 'Open source, documented',
      title: 'Hand over the code and train local teams',
      summary: 'A tool lasts only if locals can run it. Teams publish the code, write plain-language guides and train the people who will maintain it.',
      plan: ['Publish the open-source repository and a set-up checklist.', 'Walk local partners through running and updating the tool.', 'Draft short grant applications for long-term support.']
    },
    {
      n: '−01', label: 'City demo', goal: 'Community sign-off',
      title: 'Show it to the host city first',
      summary: 'Before conference visitors arrive, residents, nonprofits and local journalists who shaped the work see it first, at a relaxed demo evening.',
      plan: ['Final polish and printed bilingual quick-start sheets.', 'Practise explaining the tool without buzzwords.', 'Host-city demo and dinner.']
    },
    {
      n: '00', label: 'Showcase', goal: 'Public launch',
      title: 'Conference opens. Public showcase.',
      summary: 'On Day 00 the shipped tools meet the global community: mentors, security reviewers and public-goods funders who can carry them further.',
      plan: ['The main conference opens; squads present live results.', 'Match each tool with grant programmes and long-term backers.', 'Stay in touch with host-city partners as pilots grow.']
    }
  ];

  const TRACKS = [
    {
      id: 'flood-relief', cat: 'climate', catLabel: 'Climate & aid', code: 'TRK-01',
      title: 'Instant flood-relief payouts',
      card: 'When river sensors detect flooding, emergency aid reaches families automatically, without weeks of paperwork.',
      ships: 'A relief fund linked to open weather data, with claim links families can redeem at local shops.',
      problem: 'After floods, emergency aid often takes weeks to reach families, slowed by paperwork, middlemen and the cost of checking every claim by hand.',
      why: 'A transparent escrow tied to public rainfall and river-gauge data can release payments automatically when agreed thresholds are crossed, while private claim vouchers protect the dignity of the people receiving them.',
      roles: ['Smart-contract engineer', 'Data & sensors developer', 'Mobile designer', 'Local relief NGO']
    },
    {
      id: 'merchant-pay', cat: 'money', catLabel: 'Money & pay', code: 'TRK-02',
      title: 'Zero-fee street-vendor QR pay',
      card: 'Neighbourhood shops take instant digital payments through a simple QR code, without card fees or crypto jargon.',
      ships: 'A phone-based till that shows prices in local currency and settles instantly, with a list of trusted cash-out points.',
      problem: 'Small vendors and worker co-ops lose 2.5 to 5% of thin margins to payment processors, or wait days for settlement while prices move.',
      why: 'Sponsored transfers and passkey wallets let a vendor accept near-instant payment for almost nothing, with no seed phrases and no volatile tokens.',
      roles: ['Wallet developer', 'Front-end & QR UX', 'Local cash-out partner', 'Field tester']
    },
    {
      id: 'city-budget', cat: 'voting', catLabel: 'City voting', code: 'TRK-03',
      title: 'Private neighbourhood budgeting',
      card: 'Residents prove they live in a district and vote on local projects, without anyone seeing how they voted.',
      ships: 'A ballot app with anonymous residency codes and a public tally anyone can check.',
      problem: 'Participatory budgeting portals struggle with low trust, pressure on voters and opaque counting, which keeps the neighbourhoods that most need a say from voting.',
      why: 'Zero-knowledge proofs let a resident prove eligibility without revealing who they are, and encrypted ballots let anyone verify the final count without exposing individual votes.',
      roles: ['Privacy engineer', 'Civic UX researcher', 'Back-end developer', 'Municipal partner']
    },
    {
      id: 'repair-tracker', cat: 'works', catLabel: 'Public works', code: 'TRK-04',
      title: 'City repair and budget tracker',
      card: 'Neighbours post time-stamped photos of finished roads and schools, so everyone can see whether public money was spent.',
      ships: 'A neighbourhood map linking public tenders to residents\u2019 photo check-ins and milestone status.',
      problem: 'Citizens rarely have an easy way to see whether funded repairs, school renovations or water lines hit their promised milestones, and public records can quietly disappear.',
      why: 'Signed, time-stamped attestations make a public record that cannot be edited after the fact, checked jointly by engineers and residents.',
      roles: ['Attestations developer', 'Mapping & front-end', 'Local journalist', 'Civic lab']
    },
    {
      id: 'savings-circles', cat: 'money', catLabel: 'Money & pay', code: 'TRK-05',
      title: 'Community savings circles',
      card: 'Neighbourhood savings groups such as chamas, tandas and chit funds get a shared record with clear turns and safety locks.',
      ships: 'A lightweight app for group treasurers, with shared approvals, round reminders and a contribution history members can take with them.',
      problem: 'Millions of people rely on rotating savings groups run on paper or chat threads. Records are fragile, and members build no proof of their reliability.',
      why: 'A shared treasury that needs several members to approve each payout keeps the group\u2019s trust intact, while automating the schedule and leaving members with a portable record.',
      roles: ['Wallet developer', 'Offline-first mobile developer', 'Community organiser', 'Product designer']
    },
    {
      id: 'air-water', cat: 'climate', catLabel: 'Climate & aid', code: 'TRK-06',
      title: 'Trusted air and water sensors',
      card: 'Low-cost community sensors write readings to a public record, so pollution data cannot be quietly deleted.',
      ships: 'Open firmware that signs sensor readings, plus a public neighbourhood dashboard and alerts.',
      problem: 'Communities near industrial zones often lack trusted, tamper-proof environmental records when they press for clean-up or public-health action.',
      why: 'Readings signed on the device and anchored publicly cannot be altered later, giving journalists and health advocates data that holds up.',
      roles: ['Firmware engineer', 'Data pipeline developer', 'Visualisation front-end', 'Environmental NGO']
    }
  ];

  const ROLE_COPY = {
    fellow: { kicker: 'Plyavi · Fellow application', title: 'Apply as a Week −1 Fellow', submit: 'Send application', done: 'Thank you. Your application is in.', doneText: 'We read every application and will reply when your host city opens.' },
    partner: { kicker: 'Plyavi · Local partner', title: 'Share a problem in your city', submit: 'Send to the team', done: 'Thank you. We have your problem brief.', doneText: 'Someone from the team will reply to talk it through in plain language.' },
    sponsor: { kicker: 'Plyavi · Partnerships', title: 'Partner with Plyavi', submit: 'Send enquiry', done: 'Thank you. We will be in touch.', doneText: 'Expect a reply with the sponsor deck and options for your budget and target city.' }
  };

  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;

  /* ---------- Theme ---------- */
  const themeToggle = $('#themeToggle');
  function syncTheme() {
    const dark = root.getAttribute('data-theme') === 'dark';
    themeToggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  }
  themeToggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('plyavi-theme', next); } catch (e) { /* storage blocked */ }
    syncTheme();
  });
  syncTheme();

  /* ---------- Header, progress, current day ---------- */
  const topbar = $('#topbar');
  const progressBar = $('#progressBar');
  const dayChipValue = $('#dayChipValue');
  const dayChipLabel = $('.daychip__label');
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      topbar.classList.toggle('is-scrolled', y > 8);
      progressBar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
      updateTimelineFill();
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  const navLinks = $$('.nav a');
  const sections = $$('[data-day]');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const day = entry.target.getAttribute('data-day');
      const isWeek = day === 'Week −1';
      const isLabel = day === 'FAQ';
      dayChipLabel.textContent = isWeek ? 'Week' : isLabel ? 'Notes' : 'Day';
      dayChipValue.textContent = isWeek ? '−1' : day;
      const id = entry.target.id;
      navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + id));
    });
  }, { rootMargin: '-45% 0px -54% 0px' });
  sections.forEach((s) => sectionObserver.observe(s));

  /* ---------- Mobile menu ---------- */
  const menuBtn = $('#menuBtn');
  const sheet = $('#mobileMenu');
  function setMenu(open) {
    sheet.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  menuBtn.addEventListener('click', () => setMenu(sheet.hidden));
  sheet.addEventListener('click', (e) => { if (e.target.closest('a, button')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !sheet.hidden) { setMenu(false); menuBtn.focus(); } });
  window.matchMedia('(min-width: 961px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  /* ---------- Hero day strip ---------- */
  const strip = $$('#dayStrip li');
  const stripCode = $('#dayStripCode');
  const stripText = $('#dayStripText');
  const heroStamp = $('.stamp--rot');
  const heroStampNum = $('#heroStampNum');
  let stripIndex = 0;
  function paintStrip(i) {
    strip.forEach((li, k) => {
      li.classList.toggle('is-now', k === i);
      li.classList.toggle('is-past', k < i);
    });
    stripCode.textContent = 'Day ' + DAYS[i].n;
    stripText.textContent = DAYS[i].label;
    heroStampNum.textContent = DAYS[i].n;
    if (!reduceMotion.matches) {
      heroStamp.classList.remove('is-thump');
      void heroStamp.offsetWidth;
      heroStamp.classList.add('is-thump');
    }
  }
  paintStrip(0);
  let stripTimer = null;
  function startStrip() {
    if (reduceMotion.matches || stripTimer) return;
    stripTimer = setInterval(() => {
      stripIndex = (stripIndex + 1) % DAYS.length;
      paintStrip(stripIndex);
    }, 2600);
  }
  function stopStrip() { clearInterval(stripTimer); stripTimer = null; }
  const heroObserver = new IntersectionObserver(([entry]) => { entry.isIntersecting ? startStrip() : stopStrip(); });
  heroObserver.observe($('.hero__art'));
  document.addEventListener('visibilitychange', () => { document.hidden ? stopStrip() : startStrip(); });

  /* ---------- Live chip ---------- */
  const liveText = $('#liveText');
  if (CONFIG.nextCity && CONFIG.nextCity.dayZero) {
    const dayZero = new Date(CONFIG.nextCity.dayZero).getTime();
    const arrive = dayZero - 7 * 864e5;
    const tick = () => {
      const now = Date.now();
      const label = CONFIG.nextCity.name + (CONFIG.nextCity.event ? ' · ' + CONFIG.nextCity.event : '');
      if (now < arrive) {
        const d = Math.ceil((arrive - now) / 864e5);
        liveText.textContent = label + ' · Day −07 in ' + d + (d === 1 ? ' day' : ' days');
      } else if (now < dayZero) {
        const d = Math.ceil((dayZero - now) / 864e5);
        liveText.textContent = label + ' · Live now, Day −' + String(d).padStart(2, '0');
      } else {
        liveText.textContent = 'Next host city announcing soon';
      }
    };
    tick();
    setInterval(tick, 60000);
  }

  /* ---------- The Week ---------- */
  const tabsEl = $('#dayTabs');
  const panel = $('#dayPanel');
  const fill = $('#timelineFill');
  const timeline = $('#timeline');
  let activeDay = 0;
  tabsEl.innerHTML = DAYS.map((d, i) => (
    '<button class="daytab" type="button" role="tab" id="daytab-' + i + '" aria-controls="dayPanel" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '" data-i="' + i + '">' +
      '<span class="daytab__k">Day</span><span class="daytab__n">' + d.n + '</span><span class="daytab__l">' + d.label + '</span>' +
    '</button>'
  )).join('');
  const dayTabs = $$('.daytab', tabsEl);

  function renderDay(i, animate) {
    const d = DAYS[i];
    panel.setAttribute('aria-labelledby', 'daytab-' + i);
    panel.innerHTML =
      '<div>' +
        '<p class="dayview__code mono">Day ' + d.n + ' · ' + d.label + '<span class="pill dayview__goal">Goal: ' + d.goal + '</span></p>' +
        '<h3 class="dayview__t">' + d.title + '</h3>' +
        '<p class="dayview__p">' + d.summary + '</p>' +
      '</div>' +
      '<ul class="dayview__plan">' +
        ['Morning', 'Afternoon', 'Evening'].map((t, k) => '<li><span class="mono">' + t + '</span><p>' + d.plan[k] + '</p></li>').join('') +
      '</ul>';
    if (animate && !reduceMotion.matches) {
      panel.classList.remove('is-swap');
      void panel.offsetWidth;
      panel.classList.add('is-swap');
    }
  }
  function selectDay(i, focus) {
    activeDay = i;
    dayTabs.forEach((t, k) => {
      const on = k === i;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      t.classList.toggle('is-past', k < i);
    });
    renderDay(i, true);
    updateTimelineFill();
    const tab = dayTabs[i];
    if (focus) tab.focus({ preventScroll: true });
    if (timeline.scrollWidth > timeline.clientWidth) {
      const left = tab.offsetLeft - (timeline.clientWidth - tab.offsetWidth) / 2;
      timeline.scrollTo({ left: left, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    }
  }
  function updateTimelineFill() {
    fill.style.transform = 'scaleX(' + (activeDay / (DAYS.length - 1)) + ')';
  }
  tabsEl.addEventListener('click', (e) => {
    const t = e.target.closest('.daytab');
    if (t) selectDay(Number(t.dataset.i));
  });
  tabsEl.addEventListener('keydown', (e) => {
    const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next = null;
    if (e.key in keys) next = (activeDay + keys[e.key] + DAYS.length) % DAYS.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = DAYS.length - 1;
    if (next !== null) { e.preventDefault(); selectDay(next, true); }
  });
  renderDay(0, false);

  /* ---------- Filters ---------- */
  function bindFilter(groupSel, itemsSel, onChange) {
    const group = $(groupSel);
    group.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      const f = chip.dataset.filter;
      $$('.chip', group).forEach((c) => {
        const on = c === chip;
        c.classList.toggle('is-on', on);
        c.setAttribute('aria-pressed', String(on));
      });
      $$(itemsSel).forEach((el) => {
        const cat = el.dataset.cat;
        el.hidden = !(f === 'all' || cat === f || cat === 'all');
      });
      if (onChange) onChange(f);
    });
  }
  bindFilter('#circuitFilter', '.circuit', (f) => {
    $$('#routeSvg .city').forEach((g) => {
      const cats = g.dataset.cats.split(' ');
      g.classList.toggle('is-dim', !(f === 'all' || f === 'devcon' || cats.includes(f)));
    });
  });

  /* ---------- Tracks ---------- */
  const tracksGrid = $('#tracksGrid');
  tracksGrid.innerHTML = TRACKS.map((t) => (
    '<article class="track reveal" data-cat="' + t.cat + '">' +
      '<div class="track__top"><span class="track__code">' + t.code + '</span><span class="track__code track__cat">' + t.catLabel + '</span></div>' +
      '<h3 class="track__t">' + t.title + '</h3>' +
      '<p class="track__p">' + t.card + '</p>' +
      '<p class="track__ship"><span class="mono">Ships in 7 days</span>' + t.ships + '</p>' +
      '<button class="link-arrow" type="button" data-track="' + t.id + '">Read the brief <svg aria-hidden="true"><use href="#arrow" /></svg></button>' +
    '</article>'
  )).join('');
  bindFilter('#trackFilter', '.track');

  const trackDialog = $('#trackDialog');
  let currentTrack = null;
  tracksGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-track]');
    if (!btn) return;
    const t = TRACKS.find((x) => x.id === btn.dataset.track);
    currentTrack = t;
    $('#trackCode').textContent = t.code + ' · ' + t.catLabel;
    $('#trackTitle').textContent = t.title;
    $('#trackBody').innerHTML =
      '<div class="brief__block"><h3>The everyday problem</h3><p>' + t.problem + '</p></div>' +
      '<div class="brief__block"><h3>Why public proof helps</h3><p>' + t.why + '</p></div>' +
      '<div class="brief__block"><h3>What ships in 7 days</h3><p>' + t.ships + '</p></div>' +
      '<div class="brief__block"><h3>People needed</h3><ul class="brief__roles">' + t.roles.map((r) => '<li>' + r + '</li>').join('') + '</ul></div>';
    openDialog(trackDialog, btn);
  });
  $('#trackApply').addEventListener('click', () => {
    const t = currentTrack;
    closeDialog(trackDialog, false);
    openApply('fellow', { motivation: t ? 'I would like to work on ' + t.title.toLowerCase() + ' (' + t.code + '). ' : '' });
  });

  /* ---------- Dialog helpers ---------- */
  let lastTrigger = null;
  function openDialog(dlg, trigger) {
    lastTrigger = trigger || document.activeElement;
    if (!dlg.open) dlg.showModal();
    document.body.classList.add('has-modal');
  }
  function closeDialog(dlg, restore) {
    if (dlg.open) dlg.close();
    if (restore !== false && lastTrigger && document.contains(lastTrigger)) lastTrigger.focus({ preventScroll: true });
  }
  $$('dialog.modal').forEach((dlg) => {
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg) closeDialog(dlg);
      if (e.target.closest('[data-close]')) closeDialog(dlg);
    });
    dlg.addEventListener('close', () => {
      if (!$$('dialog.modal').some((d) => d.open)) document.body.classList.remove('has-modal');
    });
  });

  /* ---------- Application form ---------- */
  const applyDialog = $('#applyDialog');
  const form = $('#applyForm');
  const done = $('#applyDone');
  const formError = $('#formError');
  const submitBtn = $('#applySubmit');
  const roleTabs = $$('[data-role-tab]');
  let role = 'fellow';

  function setRole(next) {
    role = next;
    form.elements.role.value = next;
    roleTabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.roleTab === next)));
    $$('.form__set', form).forEach((fs) => {
      const on = fs.dataset.for === next;
      fs.hidden = !on;
      fs.disabled = !on;
    });
    const c = ROLE_COPY[next];
    $('#applyKicker').textContent = c.kicker;
    $('#applyTitle').textContent = c.title;
    submitBtn.firstChild.textContent = c.submit + ' ';
    formError.textContent = '';
  }
  roleTabs.forEach((t) => t.addEventListener('click', () => setRole(t.dataset.roleTab)));
  $('.seg').addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const i = roleTabs.findIndex((t) => t.dataset.roleTab === role);
    const n = roleTabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + roleTabs.length) % roleTabs.length];
    setRole(n.dataset.roleTab);
    n.focus();
  });

  function activeSet() { return $('.form__set[data-for="' + role + '"]', form); }

  function openApply(nextRole, preset, trigger) {
    form.hidden = false;
    done.hidden = true;
    $('.seg').hidden = false;
    setRole(nextRole || 'fellow');
    const set = activeSet();
    if (preset) {
      if (preset.circuit) { const s = $('[name="circuit"]', set); if (s) s.value = preset.circuit; }
      if (preset.interest) { const s = $('[name="interest"]', set); if (s) s.value = preset.interest; }
      if (preset.motivation) { const s = $('[name="motivation"]', set); if (s && !s.value) s.value = preset.motivation; }
    }
    openDialog(applyDialog, trigger);
    const first = $('input:not([type=hidden]):not(.hp), select, textarea', set);
    if (first && window.matchMedia('(min-width: 641px)').matches) first.focus();
  }

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-open="apply"]');
    if (!t) return;
    e.preventDefault();
    openApply(t.dataset.role, { circuit: t.dataset.circuit, interest: t.dataset.interest }, t);
  });

  const MESSAGES = {
    valueMissing: 'This field is required.',
    typeMismatchemail: 'Enter a valid email address, like name@example.com.',
    typeMismatchurl: 'Enter a full link, like https://github.com/you.'
  };
  function fieldMessage(el) {
    if (el.validity.valueMissing) return el.type === 'checkbox' ? 'Please confirm to continue.' : MESSAGES.valueMissing;
    if (el.validity.typeMismatch) return MESSAGES['typeMismatch' + el.type] || 'Check this field.';
    return '';
  }
  function setFieldError(el, msg) {
    const wrap = el.closest('.field, .check');
    let err = wrap && $('.field__err', wrap);
    if (msg) {
      el.setAttribute('aria-invalid', 'true');
      if (wrap && !err) {
        err = document.createElement('span');
        err.className = 'field__err';
        err.id = el.id ? el.id + '-err' : '';
        wrap.appendChild(err);
        if (err.id) el.setAttribute('aria-describedby', err.id);
      }
      if (err) err.textContent = msg;
    } else {
      el.removeAttribute('aria-invalid');
      if (err) err.remove();
      el.removeAttribute('aria-describedby');
    }
  }
  form.addEventListener('blur', (e) => {
    const el = e.target;
    if (el.type === 'url' && el.value && !/^https?:\/\//i.test(el.value.trim())) el.value = 'https://' + el.value.trim();
    if (el.hasAttribute('aria-invalid')) setFieldError(el, fieldMessage(el));
  }, true);
  form.addEventListener('input', (e) => {
    if (e.target.hasAttribute('aria-invalid')) setFieldError(e.target, fieldMessage(e.target));
  });
  form.addEventListener('change', (e) => {
    if (e.target.hasAttribute('aria-invalid')) setFieldError(e.target, fieldMessage(e.target));
  });

  function collect(container) {
    const data = {};
    $$('input, select, textarea', container).forEach((el) => {
      if (!el.name || el.matches(':disabled') || el.classList.contains('hp')) return;
      data[el.name] = el.type === 'checkbox' ? el.checked : el.value.trim();
    });
    return data;
  }
  function summarise(data) {
    const labels = {
      role: 'Applying as', name: 'Name', email: 'Email', organisation: 'Organisation', city: 'City', skill: 'Main skill',
      circuit: 'Circuit', link: 'Link', motivation: 'Motivation', problem: 'Problem', interest: 'Interest', notes: 'Notes', commit: 'Can attend all seven days'
    };
    const roleName = { fellow: 'Builder fellow', partner: 'Local partner', sponsor: 'Sponsor' };
    return Object.keys(data).filter((k) => data[k] !== '' && data[k] !== undefined).map((k) => {
      let v = data[k];
      if (k === 'role') v = roleName[v];
      if (typeof v === 'boolean') v = v ? 'Yes' : 'No';
      return (labels[k] || k) + ': ' + v;
    }).join('\n');
  }
  async function send(payload) {
    const res = await fetch(CONFIG.formEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
  }
  function mailtoHref(subject, body) {
    return 'mailto:' + CONFIG.contactEmail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    formError.textContent = '';
    if (form.elements.company_website.value) return;

    const fields = $$('input, select, textarea', activeSet()).filter((el) => el.willValidate);
    let firstBad = null;
    fields.forEach((el) => {
      const msg = el.checkValidity() ? '' : fieldMessage(el);
      setFieldError(el, msg);
      if (msg && !firstBad) firstBad = el;
    });
    if (firstBad) {
      formError.textContent = 'A few fields need your attention.';
      firstBad.focus();
      return;
    }

    const data = collect(form);
    const payload = Object.assign({ type: 'application', submittedAt: new Date().toISOString(), page: location.href }, data);
    const c = ROLE_COPY[role];
    const fallback = $('#doneFallback');

    if (CONFIG.formEndpoint) {
      submitBtn.classList.add('is-loading');
      submitBtn.setAttribute('aria-busy', 'true');
      try {
        await send(payload);
        fallback.hidden = true;
        $('#doneTitle').textContent = c.done;
        $('#doneText').textContent = c.doneText;
        showDone();
        form.reset();
      } catch (err) {
        formError.textContent = 'We could not send that. Check your connection and try again.';
      } finally {
        submitBtn.classList.remove('is-loading');
        submitBtn.removeAttribute('aria-busy');
      }
      return;
    }

    const text = summarise(data);
    $('#donePre').textContent = text;
    const mail = $('#doneMail');
    if (CONFIG.contactEmail) {
      mail.hidden = false;
      mail.href = mailtoHref('Plyavi · ' + c.title, text);
    } else {
      mail.hidden = true;
    }
    fallback.hidden = false;
    $('#doneTitle').textContent = 'One last step.';
    $('#doneText').textContent = CONFIG.contactEmail
      ? 'Send these details to the Plyavi team by email to complete your submission.'
      : 'Copy these details and send them to the Plyavi team to complete your submission.';
    showDone();
  });

  function showDone() {
    form.hidden = true;
    $('.seg').hidden = true;
    done.hidden = false;
    $('#applyKicker').textContent = ROLE_COPY[role].kicker;
    $('#applyTitle').textContent = role === 'fellow' ? 'Application' : role === 'partner' ? 'Problem brief' : 'Partnership enquiry';
    const heading = $('.done__t', done);
    heading.setAttribute('tabindex', '-1');
    heading.focus();
  }

  $('#doneCopy').addEventListener('click', () => copy($('#donePre').textContent));

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    toast('Copied to clipboard');
  }

  const toastEl = $('#toast');
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 2400);
  }

  /* ---------- Notify form ---------- */
  const notify = $('#notifyForm');
  const notifyEmail = $('#notifyEmail');
  const notifyMsg = $('#notifyMsg');
  notify.addEventListener('submit', async (e) => {
    e.preventDefault();
    notifyMsg.classList.remove('is-error');
    if (!notifyEmail.checkValidity()) {
      notifyEmail.setAttribute('aria-invalid', 'true');
      notifyMsg.classList.add('is-error');
      notifyMsg.textContent = notifyEmail.value ? 'That email does not look right.' : 'Add your email first.';
      notifyEmail.focus();
      return;
    }
    notifyEmail.removeAttribute('aria-invalid');
    const email = notifyEmail.value.trim();
    if (CONFIG.formEndpoint) {
      const btn = $('button', notify);
      btn.classList.add('is-loading');
      try {
        await send({ type: 'waitlist', email: email, submittedAt: new Date().toISOString() });
        notifyMsg.textContent = 'You are on the list. We will write when the next host city opens.';
        notify.reset();
      } catch (err) {
        notifyMsg.classList.add('is-error');
        notifyMsg.textContent = 'We could not add you just now. Please try again.';
      } finally {
        btn.classList.remove('is-loading');
      }
    } else if (CONFIG.contactEmail) {
      window.location.href = mailtoHref('Notify me: next Plyavi host city', 'Please add ' + email + ' to the Plyavi updates list.');
      notifyMsg.textContent = 'Your email app should open with the request ready to send.';
    } else {
      notifyMsg.classList.add('is-error');
      notifyMsg.textContent = 'Sign-ups open shortly. Please check back soon.';
    }
  });
  notifyEmail.addEventListener('input', () => {
    if (notifyEmail.hasAttribute('aria-invalid') && notifyEmail.checkValidity()) {
      notifyEmail.removeAttribute('aria-invalid');
      notifyMsg.textContent = '';
    }
  });

  /* ---------- FAQ: one open at a time ---------- */
  const qas = $$('#faqList .qa');
  qas.forEach((d) => d.addEventListener('toggle', () => {
    if (d.open) qas.forEach((o) => { if (o !== d) o.open = false; });
  }));

  /* ---------- Reveal on scroll ---------- */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  $('#year').textContent = String(new Date().getFullYear());
  onScroll();
})();
