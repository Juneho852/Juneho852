/* Dinner Helper — app logic (vanilla JS, no build step). */
(function () {
  'use strict';

  // ---------- Storage ----------
  const KEY = 'dh.';
  const load = (k, d) => { try { const v = localStorage.getItem(KEY + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const store = (k, v) => { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch (e) { /* storage full or blocked */ } };

  const DEFAULT_PROFILE = {
    size: 4, allergies: [], avoid: ['spicy'], notes: 'No shrimp or prawn. No red wine. No pesto. Low oil. No pho.', cuisine: 'mixed',
    equipment: ['ricecooker', 'wok', 'pot'], maxTime: 60, budget: 'medium', set: false
  };

  const S = {
    lang: load('lang', null),
    profile: Object.assign({}, DEFAULT_PROFILE, load('profile', {})),
    saved: load('saved', []),
    history: load('history', []),      // [{ id, at }]
    disliked: load('disliked', []),
    list: load('list', []),            // [{ id, k?, text?, q, u, s, done, from: [recipeIds] }]
    seed: 0,
    homeFilters: [],
    have: [],
    lib: { q: '', cat: 'all', main: '', time: 0, showHidden: false },
    servings: {},                      // per recipe
    rateFor: null
  };

  const app = document.getElementById('app');
  const nav = document.getElementById('nav');

  // ---------- i18n helpers ----------
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const L = o => (o && (o[S.lang] || o.en)) || '';
  const t = (k, vars) => {
    let s = UI[k] ? (UI[k][S.lang] || UI[k].en) : k;
    if (vars) Object.keys(vars).forEach(v => { s = s.replace('{' + v + '}', vars[v]); });
    return esc(s);
  };
  const byId = id => RECIPES.find(r => r.id === id);

  // ---------- Recipe rules ----------
  const ALLERGY_OPTS = ['peanuts', 'shellfish', 'egg', 'dairy', 'gluten'];
  const AVOID_OPTS = ['pork', 'beef', 'seafood', 'spicy', 'alcohol'];
  const CARD_FLAGS = ['pork', 'beef', 'peanuts', 'shellfish', 'spicy'];
  const SPECIAL_EQ = ['oven', 'blender', 'airfryer'];

  function flagsOf(r) {
    const f = new Set(r.flags || []);
    r.ing.forEach(i => (ING[i.k].flags || []).forEach(x => f.add(x)));
    return [...f];
  }
  function blockedBy(r) {
    const bad = new Set([...S.profile.allergies, ...S.profile.avoid]);
    return flagsOf(r).filter(f => bad.has(f));
  }
  function equipmentOk(r) {
    return r.equipment.filter(e => SPECIAL_EQ.includes(e)).every(e => S.profile.equipment.includes(e));
  }
  const isSafe = r => blockedBy(r).length === 0 && equipmentOk(r);
  const isVisible = r => isSafe(r) && !S.disliked.includes(r.id);

  // ---------- Quantities ----------
  const FRAC = { 0.25: '¼', 0.5: '½', 0.75: '¾' };
  function fmtNum(n) {
    const whole = Math.floor(n), rest = Math.round((n - whole) * 4) / 4;
    if (rest === 1) return String(whole + 1);
    if (!rest) return String(whole);
    return (whole ? whole : '') + FRAC[rest];
  }
  function scaleQty(q, u, factor) {
    const v = q * factor;
    if (u === 'g' || u === 'ml') return v >= 50 ? Math.round(v / 5) * 5 : Math.max(1, Math.round(v));
    if (u === 'pc' || u === 'clove') return Math.max(0.5, Math.round(v * 2) / 2);
    return Math.max(0.25, Math.round(v * 4) / 4);
  }
  // Returns { main, metric } — every quantity has a metric value.
  function fmtQty(k, q, u) {
    const it = ING[k];
    if (u === 'g' || u === 'ml') return { main: fmtNum(q) + ' ' + u, metric: '' };
    if (u === 'tbsp' || u === 'tsp') {
      const ml = q * (u === 'tbsp' ? 15 : 5);
      return { main: fmtNum(q) + ' ' + t('u_' + u), metric: (Math.round(ml * 10) / 10) + ' ml' };
    }
    const g = it && it.pcg ? Math.round(q * it.pcg) : null;
    return { main: fmtNum(q) + ' ' + t('u_' + u), metric: g ? '≈ ' + (g < 1 ? '<1' : g) + ' g' : '' };
  }
  const servingsFor = id => S.servings[id] || Math.min(6, S.profile.size || 4);

  // ---------- Small UI pieces ----------
  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('show'), 2200);
  }
  const chip = (label, on, action, value, extra = '') =>
    `<button class="chip ${on ? 'on' : ''}" data-action="${action}" data-value="${esc(value)}" aria-pressed="${on}" ${extra}>${label}</button>`;
  const heroArt = (r, big) =>
    `<div class="hero ${big ? 'big' : ''}" style="background:${r.color}" role="img" aria-label="${esc(L(r.name))}">
      <span>${r.hero[0]}</span><span>${r.hero[1]}</span><img class="photo" src="photos/${r.id}.jpg" alt="" loading="lazy" onerror="this.remove()"></div>`;
  const flagBadge = (f, strong) => `<span class="flag ${strong ? 'danger' : ''}">${FLAG_ICONS[f]} ${t('flag_' + f)}</span>`;

  function card(r, opts = {}) {
    const flags = flagsOf(r);
    const blocked = blockedBy(r);
    const show = flags.filter(f => CARD_FLAGS.includes(f) || blocked.includes(f));
    return `<a class="card ${blocked.length ? 'blocked' : ''}" href="#/recipe/${r.id}">
      ${heroArt(r)}
      <div class="card-body">
        <h3>${esc(L(r.name))}</h3>
        <div class="meta">
          <span>⏱️ ${r.time} ${t('min')}</span>
          <span>${MAIN_ICONS[r.main]} ${t('main_' + r.main)}</span>
          <span>${r.level === 'easy' ? '🟢' : '🟡'} ${t(r.level)}</span>
        </div>
        ${show.length ? `<div class="flags">${show.map(f => flagBadge(f, blocked.includes(f))).join('')}</div>` : ''}
        ${blocked.length ? `<p class="warn-line">⚠️ ${t('notForFamily')}</p>` : ''}
        ${opts.again ? `<span class="pill">↻ ${t('cookAgain')}</span>` : ''}
      </div></a>`;
  }

  // ---------- Screens ----------
  function renderLang() {
    nav.hidden = true;
    document.getElementById('topbar').hidden = true;
    app.innerHTML = `<section class="lang-screen">
      <div class="logo" aria-hidden="true">🍲</div>
      <h1>Dinner Helper</h1>
      <p class="lead">Pilih bahasa · Piliin ang wika · Choose language</p>
      ${LANGS.map(l => `<button class="btn big lang-btn ${S.lang === l.code ? 'on' : ''}" data-action="setLang" data-value="${l.code}">
        <span aria-hidden="true">${l.flag}</span> ${l.label}</button>`).join('')}
    </section>`;
  }

  function seededShuffle(arr, seed) {
    const a = arr.slice();
    let s = seed * 9301 + 49297;
    for (let i = a.length - 1; i > 0; i--) {
      s = (s * 9301 + 49297) % 233280;
      const j = Math.floor((s / 233280) * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function homePool() {
    const f = S.homeFilters;
    return RECIPES.filter(isVisible).filter(r => {
      if (r.tags.includes('basic')) return false;
      if (r.time > (S.profile.maxTime || 999) && !f.includes('quick')) return false;
      if (f.includes('quick') && r.time > 30) return false;
      if (f.includes('onepot') && !r.tags.includes('onepot')) return false;
      if (f.includes('soup') && !r.tags.includes('soup')) return false;
      if (f.includes('lunchbox') && !r.tags.includes('lunchbox')) return false;
      if (f.includes('have') && S.have.length && !S.have.includes(r.main)) return false;
      return true;
    });
  }

  function renderHome() {
    let pool = homePool();
    // Prefer the family's cuisine and avoid what was cooked in the last two meals.
    const recent = S.history.slice(0, 2).map(h => h.id);
    const ranked = seededShuffle(pool, S.seed).sort((a, b) => {
      const score = r => (recent.includes(r.id) ? 2 : 0) - (S.profile.cuisine === r.cuisine ? 1 : 0);
      return score(a) - score(b);
    });
    const picks = ranked.slice(0, 3);
    const last = S.history.length ? byId(S.history[0].id) : null;
    const mains = ['chicken', 'fish', 'egg', 'tofu', 'pork', 'beef', 'vegetables'];

    app.innerHTML = `
      <h1 class="page-title">${t('tonight')}</h1>
      ${!S.profile.set ? `<div class="notice">
          <strong>👪 ${t('setupTitle')}</strong><p>${t('setupText')}</p>
          <a class="btn secondary" href="#/family">${t('openProfile')}</a></div>` : ''}
      <div class="chips" role="group">
        ${['have', 'quick', 'onepot', 'soup', 'lunchbox'].map(f => chip(t('f_' + f), S.homeFilters.includes(f), 'homeFilter', f)).join('')}
      </div>
      ${S.homeFilters.includes('have') ? `<div class="have">
          <p>${t('haveIntro')}</p>
          <div class="chips">${mains.map(m => chip(MAIN_ICONS[m] + ' ' + t('main_' + m), S.have.includes(m), 'have', m)).join('')}</div>
        </div>` : ''}
      <div class="cards">
        ${picks.length ? picks.map(r => card(r)).join('') : `<p class="empty">${t('noResults')}</p>`}
      </div>
      ${pool.length > 3 ? `<button class="btn secondary wide" data-action="refresh">🔄 ${t('otherIdeas')}</button>` : ''}
      ${last && isVisible(last) ? `<h2>${t('cookAgain')}</h2><div class="cards small">${card(last, { again: true })}</div>` : ''}
    `;
  }

  function renderLibrary() {
    const st = S.lib;
    const q = st.q.trim().toLowerCase();
    const matches = RECIPES.filter(r => {
      if (st.cat === 'lunchbox' && !r.tags.includes('lunchbox')) return false;
      if (st.cat === 'quick' && r.time > 30) return false;
      if (st.cat === 'onepot' && !r.tags.includes('onepot')) return false;
      if (st.cat === 'soup' && !r.tags.includes('soup')) return false;
      if (['chinese', 'indonesian', 'filipino'].includes(st.cat) && r.cuisine !== st.cat) return false;
      if (st.main && r.main !== st.main) return false;
      if (st.time && r.time > st.time) return false;
      if (q) {
        const hay = [r.name.en, r.name.id, r.name.tl]
          .concat(r.ing.flatMap(i => Object.values(ING[i.k].n).concat(Object.values(ING[i.k].m || {}))))
          .join(' ').toLowerCase();
        if (!(' ' + hay).includes(' ' + q)) return false;
      }
      return true;
    });
    const visible = matches.filter(isVisible);
    const hidden = matches.filter(r => !isVisible(r));
    const shown = st.showHidden ? visible.concat(hidden) : visible;
    const cats = ['all', 'lunchbox', 'quick', 'onepot', 'soup', 'chinese', 'indonesian', 'filipino'];
    const mains = ['chicken', 'fish', 'egg', 'tofu', 'pork', 'beef', 'vegetables'];

    app.innerHTML = `
      <h1 class="page-title">${t('nav_recipes')}</h1>
      <label class="search"><span aria-hidden="true">🔍</span>
        <input id="q" type="search" value="${esc(st.q)}" placeholder="${t('search')}" aria-label="${t('search')}"></label>
      <div class="chips scroll">${cats.map(c => chip(t((UI['cat_' + c] ? 'cat_' : 'cuisine_') + c), st.cat === c, 'libCat', c)).join('')}</div>
      <div class="chips scroll">${mains.map(m => chip(MAIN_ICONS[m] + ' ' + t('main_' + m), st.main === m, 'libMain', m)).join('')}</div>
      <div class="chips scroll"><span class="chip-label">⏱️ ${t('maxTime')}</span>
        ${[0, 15, 30, 45, 60].map(m => chip(m ? '≤ ' + m + ' ' + t('min') : t('any'), st.time === m, 'libTime', m)).join('')}</div>
      ${hidden.length ? `<div class="notice slim">🛡️ ${t('hiddenN', { n: hidden.length })}
        <button class="link" data-action="toggleHidden">${st.showHidden ? t('hideAgain') : t('showHidden')}</button></div>` : ''}
      <div class="cards grid">${shown.length ? shown.map(r => card(r)).join('') : `<p class="empty">${t('noResults')}</p>`}</div>`;
  }

  function renderRecipe(id) {
    const r = byId(id);
    if (!r) { location.hash = '#/home'; return; }
    const n = servingsFor(id);
    const factor = n / r.base;
    const flags = flagsOf(r);
    const blocked = blockedBy(r);
    const isSaved = S.saved.includes(id);

    const ingRows = r.ing.map(i => {
      const it = ING[i.k];
      const qty = fmtQty(i.k, scaleQty(i.q, i.u, factor), i.u);
      const marketName = it.m && (it.m[S.lang] || it.m.en);
      return `<li class="ing">
        <div class="ing-photo" aria-hidden="true">${it.e}</div>
        <div class="ing-text">
          <div class="ing-name">${esc(L(it.n))} ${i.opt ? `<span class="badge">${t('optional')}</span>` : ''}</div>
          ${i.f ? `<div class="ing-form">🔪 ${esc(L(FORMS[i.f]))}</div>` : ''}
          ${S.lang !== 'en' ? `<div class="ing-alt">${t('english')}: ${esc(it.n.en)}</div>` : ''}
          ${marketName ? `<div class="ing-alt">🏪 ${t('market')}: ${esc(marketName)}</div>` : ''}
          ${i.sub ? `<div class="ing-sub">🔁 ${t('orUse')}: ${esc(L(i.sub))}</div>` : ''}
        </div>
        <div class="ing-qty"><strong>${qty.main}</strong>${qty.metric ? `<small>${qty.metric}</small>` : ''}</div>
      </li>`;
    }).join('');

    const rating = S.rateFor === id ? `<div class="notice rate">
        <strong>${t('didLike')}</strong>
        <div class="row"><button class="btn" data-action="rate" data-value="up">👍 ${t('yes')}</button>
        <button class="btn secondary" data-action="rate" data-value="down">👎 ${t('noHide')}</button></div></div>` : '';

    app.innerHTML = `
      <article class="recipe">
        ${rating}
        ${heroArt(r, true)}
        <h1>${esc(L(r.name))}</h1>
        <div class="meta big">
          <span>⏱️ ${t('totalTime')}: ${r.time} ${t('min')}</span>
          <span>📝 ${t('stepsN', { n: r.steps.length })}</span>
          <span>${r.level === 'easy' ? '🟢' : '🟡'} ${t(r.level)}</span>
        </div>

        <section class="warnings ${blocked.length ? 'danger' : ''}" aria-label="${t('checkFirst')}">
          <h2>⚠️ ${t('checkFirst')}</h2>
          ${blocked.length ? `<p class="danger-text">🚫 ${t('familyAvoids')}</p>` : ''}
          ${flags.length ? `<p>${t('contains')}:</p><div class="flags">${flags.map(f => flagBadge(f, blocked.includes(f))).join('')}</div>`
            : `<p>${t('noWarnings')}</p>`}
          ${!blocked.length && S.profile.set ? `<p class="ok-text">✅ ${t('safeFamily')}</p>` : ''}
        </section>

        <button class="btn big wide primary" data-action="cook">👩‍🍳 ${t('startCooking')}</button>
        <div class="row">
          <button class="btn secondary" data-action="addList">🛒 ${t('addToList')}</button>
          <button class="btn secondary" data-action="save" aria-pressed="${isSaved}">${isSaved ? '❤️ ' + t('saved') : '🤍 ' + t('save')}</button>
        </div>

        <section>
          <h2>${t('servings')}</h2>
          <div class="chips">${[2, 3, 4, 5, 6].map(s => chip('👤 ' + s + ' ' + t('people'), n === s, 'serve', s)).join('')}</div>
        </section>

        <section>
          <h2>${t('ingredients')}</h2>
          <figure class="layout" aria-label="${t('allIngredients')}">
            <div class="layout-board">${r.ing.filter(i => i.k !== 'water').map(i =>
              `<div class="layout-item"><span>${ING[i.k].e}</span><small>${esc(L(ING[i.k].n))}</small></div>`).join('')}</div>
            <figcaption>📷 ${t('allIngredients')}</figcaption>
          </figure>
          <ul class="ing-list">${ingRows}</ul>
        </section>

        <section>
          <h2>${t('equipment')}</h2>
          <div class="flags">${r.equipment.map(e => `<span class="flag neutral">${EQ_ICONS[e]} ${t('eq_' + e)}</span>`).join('')}</div>
        </section>

        <section>
          <div class="row between"><h2>${t('steps')}</h2>
            <button class="btn small secondary" data-action="readAll">🔊 ${t('readAloud')}</button></div>
          <ol class="steps">${r.steps.map((s, i) => `<li><span class="num">${i + 1}</span><p>${esc(L(s.t))}</p>
            ${s.timer ? timerButton(id, i, s.timer) : ''}</li>`).join('')}</ol>
        </section>

        <button class="btn big wide primary" data-action="cook">👩‍🍳 ${t('startCooking')}</button>
        <a class="btn wide secondary" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(L(r.name) + ' ' + L(UI.videoWord))}">▶️ ${t('watchVideo')}</a>
        <button class="btn wide secondary" data-action="cooked">✅ ${t('cookedThis')}</button>
      </article>`;
  }

  function renderCook(id, stepIdx) {
    const r = byId(id);
    if (!r) { location.hash = '#/home'; return; }
    const i = Math.max(0, Math.min(r.steps.length - 1, stepIdx || 0));
    const s = r.steps[i];
    const last = i === r.steps.length - 1;
    nav.hidden = true;
    document.getElementById('topbar').hidden = true;
    app.innerHTML = `<section class="cook">
      <div class="cook-top">
        <a class="btn small secondary" href="#/recipe/${id}">✕ ${t('exit')}</a>
        <span class="awake" id="awake" hidden>💡 ${t('screenOn')}</span>
      </div>
      <p class="cook-name">${esc(L(r.name))}</p>
      <div class="progress" aria-hidden="true"><div style="width:${((i + 1) / r.steps.length) * 100}%"></div></div>
      <p class="cook-count">${t('step')} ${i + 1} ${t('of')} ${r.steps.length}</p>
      <p class="cook-text" id="cookText">${esc(L(s.t))}</p>
      ${s.timer ? timerButton(id, i, s.timer, true) : ''}
      <button class="btn wide secondary" data-action="readStep">🔊 ${t('readAloud')}</button>
      ${activeTimersBar(id, i)}
      <div class="cook-nav">
        <button class="btn big secondary" data-action="stepGo" data-value="${i - 1}" ${i === 0 ? 'disabled' : ''}>◀ ${t('back')}</button>
        ${last ? `<button class="btn big primary" data-action="finish">✅ ${t('finish')}</button>`
               : `<button class="btn big primary" data-action="stepGo" data-value="${i + 1}">${t('next')} ▶</button>`}
      </div>
    </section>`;
    requestWakeLock();
  }

  function sectionOf(item) { return item.s || 'other'; }
  function itemLabel(item) {
    if (item.text) return esc(item.text);
    return esc(L(ING[item.k].n));
  }
  function itemQty(item) {
    if (item.text) return '';
    const q = fmtQty(item.k, item.q, item.u);
    return q.main + (q.metric ? ' · ' + q.metric : '');
  }

  function renderList() {
    const groups = {};
    S.list.forEach(it => { (groups[sectionOf(it)] = groups[sectionOf(it)] || []).push(it); });
    const order = ['veg', 'meat', 'seafood', 'dairy', 'dry', 'frozen', 'other'];
    const recipesIn = [...new Set(S.list.flatMap(i => i.from || []))].map(byId).filter(Boolean);

    app.innerHTML = `
      <h1 class="page-title">${t('listTitle')}</h1>
      ${recipesIn.length ? `<p class="muted">${t('forRecipes')}: ${recipesIn.map(r => esc(L(r.name))).join(', ')}</p>` : ''}
      ${S.list.length ? order.filter(s => groups[s]).map(s => `
        <section class="list-sec"><h2>${t('sec_' + s)}</h2>
          <ul class="shop">${groups[s].map(it => `<li class="${it.done ? 'done' : ''}">
            <label><input type="checkbox" data-action="tick" data-value="${it.id}" ${it.done ? 'checked' : ''}>
              <span class="shop-photo" aria-hidden="true">${it.k ? ING[it.k].e : '📝'}</span>
              <span class="shop-text"><span>${itemLabel(it)}</span>
                ${it.k && S.lang !== 'en' ? `<small>${esc(ING[it.k].n.en)}</small>` : ''}</span>
              <span class="shop-qty">${itemQty(it)}</span></label></li>`).join('')}</ul></section>`).join('')
        : `<p class="empty">🛒 ${t('listEmpty')}</p>`}
      <form class="add-item" data-action="addCustom">
        <input id="custom" type="text" placeholder="${t('itemPlaceholder')}" aria-label="${t('itemPlaceholder')}" maxlength="80">
        <button class="btn" type="submit">＋ ${t('addItem')}</button>
      </form>
      ${S.list.length ? `
        <button class="btn wide whatsapp" data-action="shareWA">💬 ${t('shareWA')}</button>
        <div class="row">
          <button class="btn secondary" data-action="copyList">📋 ${t('copy')}</button>
          <button class="btn secondary" data-action="removeBought">✔️ ${t('removeBought')}</button>
        </div>
        <button class="btn wide ghost" data-action="clearList">🗑️ ${t('clearList')}</button>
        <p class="muted center">📶 ${t('offlineOk')}</p>` : ''}`;
  }

  function renderSaved() {
    const saved = S.saved.map(byId).filter(Boolean);
    const seen = new Set();
    const recent = S.history.filter(h => !seen.has(h.id) && seen.add(h.id)).slice(0, 6).map(h => byId(h.id)).filter(Boolean);
    const disliked = S.disliked.map(byId).filter(Boolean);
    app.innerHTML = `
      <h1 class="page-title">${t('savedTitle')}</h1>
      <div class="cards grid">${saved.length ? saved.map(r => card(r)).join('') : `<p class="empty">${t('noSaved')}</p>`}</div>
      <h2>${t('recent')}</h2>
      <div class="cards grid">${recent.length ? recent.map(r => card(r, { again: true })).join('') : `<p class="empty">${t('noRecent')}</p>`}</div>
      ${disliked.length ? `<h2>${t('dislikedTitle')}</h2><ul class="plain">${disliked.map(r =>
        `<li><span>${esc(L(r.name))}</span><button class="btn small secondary" data-action="undislike" data-value="${r.id}">${t('showAgain')}</button></li>`).join('')}</ul>` : ''}`;
  }

  function renderFamily() {
    const p = S.profile;
    const box = (group, v, label, on) =>
      `<label class="check"><input type="checkbox" name="${group}" value="${v}" ${on ? 'checked' : ''}><span>${label}</span></label>`;
    const radio = (group, v, label, on) =>
      `<label class="check radio"><input type="radio" name="${group}" value="${v}" ${on ? 'checked' : ''}><span>${label}</span></label>`;
    app.innerHTML = `
      <h1 class="page-title">${t('familyTitle')}</h1>
      <p class="muted">${t('familyIntro')}</p>
      <form id="family" class="form" data-action="saveFamily">
        <fieldset><legend>${t('howMany')}</legend><div class="opts">
          ${[2, 3, 4, 5, 6].map(n => radio('size', n, n === 6 ? '6+' : n, p.size === n)).join('')}</div></fieldset>
        <fieldset><legend>${t('allergies')}</legend><div class="opts">
          ${ALLERGY_OPTS.map(a => box('allergies', a, FLAG_ICONS[a] + ' ' + t('flag_' + a), p.allergies.includes(a))).join('')}</div></fieldset>
        <fieldset><legend>${t('avoid')}</legend><div class="opts">
          ${AVOID_OPTS.map(a => box('avoid', a, FLAG_ICONS[a] + ' ' + t('flag_' + a), p.avoid.includes(a))).join('')}</div></fieldset>
        <fieldset><legend>${t('notes')}</legend>
          <textarea name="notes" rows="2" placeholder="${t('notesPh')}">${esc(p.notes)}</textarea></fieldset>
        <fieldset><legend>${t('style')}</legend><div class="opts">
          ${['indonesian', 'filipino', 'chinese', 'mixed'].map(c => radio('cuisine', c, t('cuisine_' + c), p.cuisine === c)).join('')}</div></fieldset>
        <fieldset><legend>${t('kitchen')}</legend><div class="opts">
          ${['ricecooker', 'wok', 'pot', 'steamer', 'oven', 'blender', 'airfryer'].map(e => box('equipment', e, EQ_ICONS[e] + ' ' + t('eq_' + e), p.equipment.includes(e))).join('')}</div></fieldset>
        <fieldset><legend>${t('weekdayTime')}</legend><div class="opts">
          ${[15, 30, 45, 60].map(m => radio('maxTime', m, m + ' ' + t('min'), p.maxTime === m)).join('')}</div></fieldset>
        <fieldset><legend>${t('budget')}</legend><div class="opts">
          ${['low', 'medium', 'flexible'].map(b => radio('budget', b, t('b_' + b), p.budget === b)).join('')}</div></fieldset>
        <button class="btn big wide primary" type="submit">💾 ${t('saveProfile')}</button>
      </form>`;
  }

  // ---------- Timers ----------
  const timers = {}; // key -> { end, left, total, paused, fired, rid, step }
  function timerKey(rid, step) { return rid + ':' + step; }
  function fmtClock(sec) {
    sec = Math.max(0, Math.ceil(sec));
    return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
  }
  function timerLeft(tm) { return tm.paused ? tm.left : (tm.end - Date.now()) / 1000; }
  function timerButton(rid, step, secs, big) {
    const k = timerKey(rid, step);
    const tm = timers[k];
    const label = !tm ? `⏲️ ${t('startTimer')} · ${fmtClock(secs)}`
      : tm.fired ? `🔔 ${t('timeUp')}`
      : `${tm.paused ? '▶ ' + t('resume') : '⏸ ' + t('pause')} · <span data-timer="${k}">${fmtClock(timerLeft(tm))}</span>`;
    return `<button class="btn timer ${big ? 'big wide' : 'small'} ${tm && !tm.paused && !tm.fired ? 'running' : ''} ${tm && tm.fired ? 'fired' : ''}"
      data-action="timer" data-value="${k}" data-secs="${secs}">${label}</button>`;
  }
  function activeTimersBar(rid, current) {
    const others = Object.entries(timers).filter(([k, tm]) => tm.rid === rid && tm.step !== current && !tm.fired);
    if (!others.length) return '';
    return `<div class="timer-bar">${others.map(([k, tm]) =>
      `<span>⏲️ ${t('step')} ${tm.step + 1}: <strong data-timer="${k}">${fmtClock(timerLeft(tm))}</strong></span>`).join('')}</div>`;
  }
  function toggleTimer(k, secs) {
    const [rid, step] = k.split(':');
    const tm = timers[k];
    unlockAudio();
    if (!tm || tm.fired) timers[k] = { end: Date.now() + secs * 1000, total: secs, paused: false, fired: false, rid, step: +step };
    else if (tm.paused) { tm.end = Date.now() + tm.left * 1000; tm.paused = false; }
    else { tm.left = timerLeft(tm); tm.paused = true; }
    route();
  }
  setInterval(() => {
    Object.entries(timers).forEach(([k, tm]) => {
      if (tm.paused || tm.fired) return;
      const left = timerLeft(tm);
      document.querySelectorAll(`[data-timer="${k}"]`).forEach(el => { el.textContent = fmtClock(left); });
      if (left <= 0) { tm.fired = true; alarm(tm); }
    });
  }, 500);

  let audioCtx = null;
  function unlockAudio() {
    try { if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)(); if (audioCtx.state === 'suspended') audioCtx.resume(); } catch (e) { /* no audio */ }
  }
  function alarm(tm) {
    if (navigator.vibrate) navigator.vibrate([400, 200, 400, 200, 400]);
    if (audioCtx) {
      [0, 0.5, 1].forEach(d => {
        const o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.frequency.value = 880; o.connect(g); g.connect(audioCtx.destination);
        g.gain.setValueAtTime(0.3, audioCtx.currentTime + d);
        o.start(audioCtx.currentTime + d); o.stop(audioCtx.currentTime + d + 0.3);
      });
    }
    const r = byId(tm.rid);
    const dlg = document.getElementById('alarm');
    dlg.querySelector('p').textContent = (r ? L(r.name) + ' · ' : '') + L(UI.step) + ' ' + (tm.step + 1);
    dlg.querySelector('h2').textContent = L(UI.timeUp);
    dlg.querySelector('button').textContent = L(UI.ok);
    dlg.hidden = false;
    route();
  }

  // ---------- Wake lock & speech ----------
  let wakeLock = null;
  async function requestWakeLock() {
    try {
      if ('wakeLock' in navigator && !wakeLock) {
        wakeLock = await navigator.wakeLock.request('screen');
        wakeLock.addEventListener('release', () => { wakeLock = null; });
      }
      const el = document.getElementById('awake');
      if (el) el.hidden = !wakeLock;
    } catch (e) { /* not supported or denied */ }
  }
  function releaseWakeLock() { if (wakeLock) { wakeLock.release(); wakeLock = null; } }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && location.hash.startsWith('#/cook/')) requestWakeLock();
  });

  function speak(text) {
    if (!('speechSynthesis' in window)) return;
    const synth = window.speechSynthesis;
    if (synth.speaking) { synth.cancel(); return; }
    const code = LANGS.find(l => l.code === S.lang).speech;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = code;
    u.rate = 0.9;
    const voices = synth.getVoices();
    const prefix = code.split('-')[0];
    const v = voices.find(x => x.lang && (x.lang.toLowerCase().startsWith(prefix) || (prefix === 'fil' && x.lang.toLowerCase().startsWith('tl'))));
    if (v) u.voice = v; else if (voices.length) toast(L(UI.noVoice));
    synth.speak(u);
  }

  // ---------- Shopping list ----------
  function addRecipeToList(r) {
    const factor = servingsFor(r.id) / r.base;
    r.ing.forEach(i => {
      const it = ING[i.k];
      if (it.noList) return;
      const q = scaleQty(i.q, i.u, factor);
      const existing = S.list.find(x => x.k === i.k && x.u === i.u);
      if (existing) {
        existing.q = Math.round((existing.q + q) * 100) / 100;
        existing.done = false;
        if (!existing.from.includes(r.id)) existing.from.push(r.id);
      } else {
        S.list.push({ id: 'i' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), k: i.k, q, u: i.u, s: it.s, done: false, from: [r.id] });
      }
    });
    store('list', S.list);
  }
  function listAsText() {
    const order = ['veg', 'meat', 'seafood', 'dairy', 'dry', 'frozen', 'other'];
    const lines = ['🛒 ' + L(UI.listTitle)];
    order.forEach(s => {
      const items = S.list.filter(i => sectionOf(i) === s && !i.done);
      if (!items.length) return;
      lines.push('', '*' + L(UI['sec_' + s]) + '*');
      items.forEach(i => {
        if (i.text) { lines.push('▫️ ' + i.text); return; }
        const name = L(ING[i.k].n) + (S.lang !== 'en' ? ' (' + ING[i.k].n.en + ')' : '');
        const q = fmtQty(i.k, i.q, i.u);
        lines.push('▫️ ' + name + ' — ' + q.main.replace(/&amp;/g, '&') + (q.metric ? ' / ' + q.metric : ''));
      });
    });
    return lines.join('\n');
  }

  // ---------- Events ----------
  app.addEventListener('click', e => {
    const el = e.target.closest('[data-action]');
    if (!el || el.tagName === 'FORM' || el.type === 'checkbox') return;
    const a = el.dataset.action, v = el.dataset.value;
    const rid = (location.hash.match(/^#\/(?:recipe|cook)\/([^/]+)/) || [])[1];
    switch (a) {
      case 'setLang':
        S.lang = v; store('lang', v);
        document.documentElement.lang = v === 'tl' ? 'fil' : v;
        location.hash = '#/home'; route(); break;
      case 'homeFilter': {
        const f = S.homeFilters;
        f.includes(v) ? f.splice(f.indexOf(v), 1) : f.push(v);
        S.seed = 0; route(); break;
      }
      case 'have': S.have.includes(v) ? S.have.splice(S.have.indexOf(v), 1) : S.have.push(v); route(); break;
      case 'refresh': S.seed++; route(); break;
      case 'libCat': S.lib.cat = v; route(); break;
      case 'libMain': S.lib.main = S.lib.main === v ? '' : v; route(); break;
      case 'libTime': S.lib.time = +v; route(); break;
      case 'toggleHidden': S.lib.showHidden = !S.lib.showHidden; route(); break;
      case 'serve': S.servings[rid] = +v; route(); break;
      case 'save':
        S.saved.includes(rid) ? S.saved.splice(S.saved.indexOf(rid), 1) : S.saved.unshift(rid);
        store('saved', S.saved); route(); break;
      case 'addList': addRecipeToList(byId(rid)); toast(L(UI.addedToList)); break;
      case 'cook': unlockAudio(); location.hash = `#/cook/${rid}/0`; break;
      case 'stepGo': window.speechSynthesis && speechSynthesis.cancel(); location.hash = `#/cook/${rid}/${v}`; break;
      case 'finish':
      case 'cooked':
        S.history.unshift({ id: rid, at: Date.now() });
        S.history = S.history.slice(0, 30);
        store('history', S.history);
        S.rateFor = rid;
        if (a === 'finish') location.hash = `#/recipe/${rid}`; else { route(); window.scrollTo(0, 0); }
        break;
      case 'rate':
        if (v === 'down' && !S.disliked.includes(S.rateFor)) { S.disliked.push(S.rateFor); store('disliked', S.disliked); toast(L(UI.hiddenToast)); }
        else toast(L(UI.thanks));
        if (S.history[0]) { S.history[0].rating = v; store('history', S.history); }
        S.rateFor = null; route(); break;
      case 'undislike': S.disliked = S.disliked.filter(x => x !== v); store('disliked', S.disliked); route(); break;
      case 'timer': toggleTimer(v, +el.dataset.secs); break;
      case 'readStep': speak(document.getElementById('cookText').textContent); break;
      case 'readAll': {
        const r = byId(rid);
        const text = [L(r.name), L(UI.ingredients) + ':']
          .concat(r.ing.map(i => L(ING[i.k].n) + ', ' + fmtQty(i.k, scaleQty(i.q, i.u, servingsFor(rid) / r.base), i.u).main))
          .concat([L(UI.steps) + ':'], r.steps.map((s, i) => (i + 1) + '. ' + L(s.t))).join('. ');
        speak(text); break;
      }
      case 'shareWA': window.open('https://wa.me/?text=' + encodeURIComponent(listAsText()), '_blank', 'noopener'); break;
      case 'copyList':
        (navigator.clipboard ? navigator.clipboard.writeText(listAsText()) : Promise.reject())
          .then(() => toast(L(UI.copied)), () => toast('—'));
        break;
      case 'removeBought': S.list = S.list.filter(i => !i.done); store('list', S.list); route(); break;
      case 'clearList': S.list = []; store('list', S.list); route(); break;
    }
  });

  app.addEventListener('change', e => {
    if (e.target.dataset.action === 'tick') {
      const it = S.list.find(i => i.id === e.target.dataset.value);
      if (it) { it.done = e.target.checked; store('list', S.list); route(); }
    }
  });

  app.addEventListener('input', e => {
    if (e.target.id === 'q') {
      S.lib.q = e.target.value;
      const pos = e.target.selectionStart;
      renderLibrary();
      const q = document.getElementById('q');
      q.focus(); q.setSelectionRange(pos, pos);
    }
  });

  app.addEventListener('submit', e => {
    e.preventDefault();
    const form = e.target;
    if (form.dataset.action === 'addCustom') {
      const input = form.querySelector('#custom');
      const text = input.value.trim();
      if (!text) return;
      S.list.push({ id: 'c' + Date.now().toString(36), text, s: 'other', done: false, from: [] });
      store('list', S.list); route();
      document.getElementById('custom').focus();
    }
    if (form.dataset.action === 'saveFamily') {
      const fd = new FormData(form);
      S.profile = {
        size: +fd.get('size') || 4,
        allergies: fd.getAll('allergies'),
        avoid: fd.getAll('avoid'),
        notes: (fd.get('notes') || '').toString().slice(0, 300),
        cuisine: fd.get('cuisine') || 'mixed',
        equipment: fd.getAll('equipment'),
        maxTime: +fd.get('maxTime') || 60,
        budget: fd.get('budget') || 'medium',
        set: true
      };
      store('profile', S.profile);
      toast(L(UI.profileSaved));
      location.hash = '#/home';
    }
  });

  document.getElementById('alarm').addEventListener('click', e => {
    if (e.target.tagName === 'BUTTON') document.getElementById('alarm').hidden = true;
  });

  // ---------- Router ----------
  function setChrome(active) {
    const top = document.getElementById('topbar');
    top.hidden = false;
    nav.hidden = false;
    const cur = LANGS.find(l => l.code === S.lang);
    top.innerHTML = `<a href="#/home" class="brand">🍲 Dinner Helper</a>
      <a class="btn small secondary" href="#/lang" aria-label="${t('language')}">🌐 ${cur.flag} ${cur.code.toUpperCase()}</a>`;
    const items = [['home', '🏠'], ['recipes', '📖'], ['list', '🛒'], ['saved', '❤️'], ['family', '👪']];
    nav.innerHTML = items.map(([k, ic]) => {
      const badge = k === 'list' && S.list.filter(i => !i.done).length ? `<b class="count">${S.list.filter(i => !i.done).length}</b>` : '';
      return `<a href="#/${k}" class="${active === k ? 'on' : ''}" ${active === k ? 'aria-current="page"' : ''}>
        <span aria-hidden="true">${ic}</span>${badge}<span>${t('nav_' + k)}</span></a>`;
    }).join('');
  }

  let lastRoute = '';
  function route() {
    const parts = location.hash.replace(/^#\/?/, '').split('/');
    const page = parts[0] || 'home';
    const changed = location.hash !== lastRoute;
    lastRoute = location.hash;
    if (page !== 'cook') releaseWakeLock();
    if (!S.lang || page === 'lang') { renderLang(); return; }
    document.documentElement.lang = S.lang === 'tl' ? 'fil' : S.lang;
    switch (page) {
      case 'recipe': setChrome('recipes'); renderRecipe(parts[1]); break;
      case 'cook': renderCook(parts[1], parseInt(parts[2], 10) || 0); break;
      case 'recipes': setChrome('recipes'); renderLibrary(); break;
      case 'list': setChrome('list'); renderList(); break;
      case 'saved': setChrome('saved'); renderSaved(); break;
      case 'family': setChrome('family'); renderFamily(); break;
      default: setChrome('home'); renderHome();
    }
    if (changed) window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  if ('speechSynthesis' in window) speechSynthesis.getVoices();
  route();

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
})();
