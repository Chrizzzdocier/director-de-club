/* Cancha de Tinta · R15.4.2 — Capa de presentación modular
 * Depende solo de window.CT1542Core (o argumento core).
 * Copy natural y directo: Continuar, Invertir, Contratar, Despedir, Firmar, Rechazar, Lanzar, Liquidar, Aceptar, Mantener.
 */
(function (root, factory) {
  const api = factory(root && root.CT1542Core);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.CT1542UI = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (defaultCore) {
  'use strict';

  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  function fmtMoney(cents, currency = 'MXN') {
    const val = Number.isFinite(cents) ? cents / 100 : 0;
    try {
      return new Intl.NumberFormat('es-MX', {
        style: 'currency',
        currency,
        maximumFractionDigits: 0
      }).format(val);
    } catch (_) {
      return '$' + Math.round(val).toLocaleString('es-MX');
    }
  }

  /* Vista previa SVG en vivo de la tercera equipación */
  function renderKitSvg(design = {}, abbr = 'CT') {
    const base = /^#[0-9a-f]{3,6}$/i.test(design.base || '') ? design.base : '#182442';
    const accent = /^#[0-9a-f]{3,6}$/i.test(design.accent || '') ? design.accent : '#ffda48';
    const collar = /^#[0-9a-f]{3,6}$/i.test(design.collar || '') ? design.collar : accent;
    const pattern = design.pattern || 'solid';
    const clipId = 'kitClip-' + String(abbr).replace(/[^a-z0-9]/gi, '') + '-' + pattern;

    let overlay = '';
    if (pattern === 'sash') {
      overlay = '<polygon points="18,14 42,14 106,136 82,136" fill="' + esc(accent) + '" opacity="0.92"/>';
    } else if (pattern === 'split') {
      overlay = '<rect x="60" y="10" width="60" height="130" fill="' + esc(accent) + '" opacity="0.92"/>';
    } else if (pattern === 'hoops') {
      overlay = [34, 62, 90, 118].map((y) =>
        '<rect x="10" y="' + y + '" width="100" height="14" fill="' + esc(accent) + '" opacity="0.9"/>'
      ).join('');
    } else if (pattern === 'pinstripe') {
      overlay = [34, 48, 62, 76, 90].map((x) =>
        '<rect x="' + x + '" y="14" width="3" height="126" fill="' + esc(accent) + '" opacity="0.82"/>'
      ).join('');
    }

    const shirtPath = 'M36 16 L48 12 Q60 22 72 12 L84 16 L110 38 L96 58 L86 50 L86 134 L34 134 L34 50 L24 58 L10 38 Z';
    return '<svg viewBox="0 0 120 144" role="img" aria-label="Vista previa de tercera equipación">' +
      '<defs><clipPath id="' + esc(clipId) + '"><path d="' + shirtPath + '"/></clipPath></defs>' +
      '<path d="' + shirtPath + '" fill="' + esc(base) + '"/>' +
      '<g clip-path="url(#' + esc(clipId) + ')">' + overlay + '</g>' +
      '<path d="M46 13 Q60 26 74 13" fill="none" stroke="' + esc(collar) + '" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="' + shirtPath + '" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1.8"/>' +
      '<circle cx="74" cy="48" r="9" fill="rgba(10,16,31,0.78)" stroke="' + esc(collar) + '" stroke-width="1.6"/>' +
      '<text x="74" y="51.5" text-anchor="middle" fill="#fff" font-size="7.5" font-weight="800">' + esc(String(abbr).slice(0, 3).toUpperCase()) + '</text>' +
      '</svg>';
  }

  /* Tarjeta: Hospital nv. 1..10 y Especialistas */
  function renderHospitalCard(world, clubId, currency = 'MXN', core = defaultCore) {
    const med = core.SPECIALISTS_1542.medicalProfile(world, clubId);
    const quote = core.FACILITIES_1542.quoteUpgrade(world, clubId, 'medical');
    const st = core.getClubState(world, clubId);
    const specs = Object.values(core.SPECIALISTS_1542.DEFS).map((def) => {
      const active = st.specialists[def.id];
      return '<div class="ct1542-risk-row">' +
        '<span class="ct1542-dot" data-level="' + (active ? 'verde' : 'ambar') + '"></span>' +
        '<div><strong>' + esc(def.label) + '</strong>' +
        '<p class="ct1542-sub">' + (active ? esc(active.tierLabel) + ' · ' + esc(fmtMoney(active.monthlyWage, currency)) + '/mes' : 'Vacante') + '</p></div>' +
        (active
          ? '<button type="button" class="ct1542-btn" data-variant="danger" data-ct1542="fire-spec:' + esc(def.id) + '">Despedir</button>'
          : '<button type="button" class="ct1542-btn" data-ct1542="hire-spec:' + esc(def.id) + '">Contratar</button>') +
      '</div>';
    }).join('');

    return '<section class="ct1542-card" aria-label="Hospital y especialistas">' +
      '<div class="ct1542-head"><h3>' + esc(med.tierName) + '</h3><span class="ct1542-badge" data-tone="ok">Nv. ' + med.medicalLevel + '/10</span></div>' +
      '<div class="ct1542-metrics">' +
        '<div class="ct1542-metric"><span>Recuperación</span><strong>-' + Math.round(med.recoveryBonus * 100) + '% baja</strong></div>' +
        '<div class="ct1542-metric"><span>Prevención</span><strong>-' + Math.round(med.preventionPct * 100) + '% riesgo</strong></div>' +
        '<div class="ct1542-metric"><span>Plazas médicas</span><strong>' + med.slotsUsed + '/' + med.slotsMax + '</strong></div>' +
        '<div class="ct1542-metric"><span>Costo mensual</span><strong>' + esc(fmtMoney(med.monthlyCost, currency)) + '</strong></div>' +
      '</div>' +
      (quote && !quote.maxed && !quote.inProgress
        ? '<div class="ct1542-actions"><button type="button" class="ct1542-btn" data-variant="primary" data-ct1542="upgrade:medical"' + (quote.ok ? '' : ' disabled') + '>Invertir · ' + esc(fmtMoney(quote.cost, currency)) + '</button></div>'
        : '') +
      '<div class="ct1542-risk-list">' + specs + '</div>' +
    '</section>';
  }

  /* Tarjeta: Parte Médico — Columna "En riesgo" */
  function renderInjuryRiskCard(state, opts = {}, core = defaultCore) {
    const rows = core.injuryRiskBoard(state, opts).slice(0, opts.limit || 10);
    const items = rows.map((r) =>
      '<div class="ct1542-risk-row">' +
        '<span class="ct1542-dot" data-level="' + esc(r.level) + '"></span>' +
        '<div><strong>' + esc(r.name) + ' · ' + esc(r.role) + '</strong>' +
          '<div class="ct1542-tags">' + r.tags.map((t) => '<span class="ct1542-tag">' + esc(t) + '</span>').join('') + '</div>' +
        '</div>' +
        '<span class="ct1542-badge" data-tone="' + esc(r.level) + '">' + esc(r.label) + ' · ' + r.score + '%</span>' +
      '</div>'
    ).join('');

    return '<section class="ct1542-card" aria-label="En riesgo">' +
      '<div class="ct1542-head"><h3>En riesgo</h3><span class="ct1542-badge">' + rows.filter((x) => x.level === 'rojo').length + ' en alerta</span></div>' +
      '<div class="ct1542-risk-list">' + (items || '<p class="ct1542-sub">Plantilla fresca.</p>') + '</div>' +
    '</section>';
  }

  /* Tarjeta: Derechos de nombre del estadio */
  function renderNamingCard(world, clubId, clubName, stadiumBase, currency = 'MXN', core = defaultCore) {
    const st = core.getClubState(world, clubId);
    if (st.naming) {
      return '<section class="ct1542-card" aria-label="Derechos de nombre">' +
        '<div class="ct1542-head"><h3>' + esc(st.naming.name) + '</h3><span class="ct1542-badge" data-tone="ok">Vigente</span></div>' +
        '<div class="ct1542-metrics">' +
          '<div class="ct1542-metric"><span>Ingreso mensual</span><strong>' + esc(fmtMoney(st.naming.monthlyIncome, currency)) + '</strong></div>' +
          '<div class="ct1542-metric"><span>Rescisión</span><strong>' + esc(fmtMoney(st.naming.exitPenalty, currency)) + '</strong></div>' +
        '</div>' +
        '<div class="ct1542-actions"><button type="button" class="ct1542-btn" data-variant="danger" data-ct1542="naming-terminate">Rescindir</button></div>' +
      '</section>';
    }
    const offers = core.STADIUM_NAMING_1542.listOffers(world, clubId, clubName, stadiumBase);
    const list = offers.map((o) =>
      '<div class="ct1542-risk-row">' +
        '<span class="ct1542-dot" data-level="' + (o.fansDelta <= -8 ? 'rojo' : o.fansDelta <= -5 ? 'ambar' : 'verde') + '"></span>' +
        '<div><strong>' + esc(o.proposedName) + '</strong><p class="ct1542-sub">' + esc(fmtMoney(o.monthlyIncome, currency)) + '/mes · ' + o.months + ' meses · Afición ' + o.fansDelta + '</p></div>' +
        '<button type="button" class="ct1542-btn" data-variant="gold" data-ct1542="naming-accept:' + esc(o.id) + '">Firmar</button>' +
      '</div>'
    ).join('');
    return '<section class="ct1542-card" aria-label="Derechos de nombre">' +
      '<div class="ct1542-head"><h3>Derechos de nombre</h3><span class="ct1542-badge">Identidad</span></div>' +
      '<div class="ct1542-risk-list">' + list + '</div>' +
      '<div class="ct1542-actions"><button type="button" class="ct1542-btn" data-ct1542="naming-reject">Mantener nombre</button></div>' +
    '</section>';
  }

  /* Tarjeta: Tercera equipación + medidor de recepción de la grada */
  function renderThirdKitCard(world, clubId, design, opts = {}, core = defaultCore) {
    const st = core.getClubState(world, clubId);
    const evalRes = core.THIRD_KIT_1542.evaluateDesign(world, clubId, design, opts.context || {});
    const currency = opts.currency || 'MXN';
    const active = st.thirdKit;

    return '<section class="ct1542-card" aria-label="Tercera equipación">' +
      '<div class="ct1542-head"><h3>Tercera equipación</h3><span class="ct1542-badge" data-tone="' + esc(evalRes.tone) + '">Grada ' + evalRes.score + '/100</span></div>' +
      '<div class="ct1542-kit-stage">' +
        '<div class="ct1542-kit-svg">' + renderKitSvg(design, opts.abbr || 'CT') + '</div>' +
        '<div style="display:grid;gap:8px;width:100%">' +
          '<p class="ct1542-sub">' + esc(evalRes.headline) + '</p>' +
          '<div class="ct1542-bar"><i style="width:' + evalRes.score + '%"></i></div>' +
          (active
            ? '<div class="ct1542-metrics">' +
                '<div class="ct1542-metric"><span>Stock</span><strong>' + active.stock + '/' + active.units + '</strong></div>' +
                '<div class="ct1542-metric"><span>Ventas</span><strong>' + esc(fmtMoney(active.revenue, currency)) + '</strong></div>' +
              '</div>'
            : '') +
          '<div class="ct1542-actions">' +
            (active && active.stock > 0
              ? '<button type="button" class="ct1542-btn" data-variant="gold" data-ct1542="kit-campaign">Campaña</button>' +
                '<button type="button" class="ct1542-btn" data-variant="danger" data-ct1542="kit-liquidate">Liquidar</button>'
              : '<button type="button" class="ct1542-btn" data-variant="primary" data-ct1542="kit-launch:limitada">Lanzar limitada</button>' +
                '<button type="button" class="ct1542-btn" data-ct1542="kit-launch:masiva">Lanzar masiva</button>') +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  /* Tarjeta: Agencias y reputación */
  function renderAgenciesCard(world, clubId, limit = 6, core = defaultCore) {
    const rows = core.AGENTS_1542.AGENCIES.slice(0, limit).map((ag) => {
      const mods = core.AGENTS_1542.agencyModifiers(world, clubId, ag.id);
      return '<div class="ct1542-risk-row">' +
        '<span class="ct1542-dot" data-level="' + (mods.relation === 'aliada' ? 'verde' : mods.relation === 'tensa' ? 'rojo' : 'ambar') + '"></span>' +
        '<div><strong>' + esc(ag.name) + '</strong><p class="ct1542-sub">Comisión ' + mods.commPct + '% · Paciencia ' + mods.patience + '</p></div>' +
        '<span class="ct1542-badge" data-tone="' + esc(mods.relation) + '">' + mods.reputation + '/100</span>' +
      '</div>';
    }).join('');
    return '<section class="ct1542-card" aria-label="Agencias">' +
      '<div class="ct1542-head"><h3>Agencias</h3><span class="ct1542-badge">16 activas</span></div>' +
      '<div class="ct1542-risk-list">' + rows + '</div>' +
    '</section>';
  }

  /* Tarjeta: Evento inesperado en el teléfono */
  function renderEventCard(eventObj) {
    if (!eventObj) return '';
    const btns = (eventObj.choices || []).map((c, idx) =>
      '<button type="button" class="ct1542-btn" data-variant="' + (idx === 0 ? 'primary' : 'default') + '" data-ct1542="event-choice:' + esc(c.id) + '">' + esc(c.label) + '</button>'
    ).join('');
    return '<section class="ct1542-card" aria-label="' + esc(eventObj.title) + '">' +
      '<div class="ct1542-head"><h3>' + esc(eventObj.title) + '</h3><span class="ct1542-badge" data-tone="warn">Nuevo</span></div>' +
      '<p class="ct1542-sub">' + esc(eventObj.body) + '</p>' +
      '<div class="ct1542-actions">' + btns + '</div>' +
    '</section>';
  }

  /* Tarjeta: Finanzas (Variable vs Fijo) + Aviso de calendario comprimido */
  function renderFinanceCard(world, clubId, opts = {}, core = defaultCore) {
    const b = core.FINANCE_1542.monthlyBreakdown(world, clubId, opts);
    const currency = opts.currency || 'MXN';
    return '<section class="ct1542-card" aria-label="Finanzas">' +
      '<div class="ct1542-head"><h3>Variable vs Fijo</h3><span class="ct1542-badge" data-tone="' + (b.reserveAlert ? 'rojo' : 'ok') + '">' + (b.reserveAlert ? 'Riesgo reserva' : 'Equilibrado') + '</span></div>' +
      '<div class="ct1542-metrics">' +
        '<div class="ct1542-metric"><span>Ingresos variables</span><strong>' + esc(fmtMoney(b.variable.incomeTotal, currency)) + '</strong></div>' +
        '<div class="ct1542-metric"><span>Costos fijos</span><strong>' + esc(fmtMoney(b.fixed.total, currency)) + '</strong></div>' +
        '<div class="ct1542-metric"><span>Mantenimiento</span><strong>' + esc(fmtMoney(b.fixed.facilities, currency)) + '</strong></div>' +
        '<div class="ct1542-metric"><span>Comisiones</span><strong>' + esc(fmtMoney(b.variable.commissions, currency)) + '</strong></div>' +
      '</div>' +
      (b.reserveAlert ? '<div class="ct1542-alert-banner">' + esc(b.alertText) + '</div>' : '') +
      '<div class="ct1542-actions"><button type="button" class="ct1542-btn" data-variant="primary" data-ct1542="continue">Continuar</button></div>' +
    '</section>';
  }

  function renderCongestionBanner(congestionInfo) {
    if (!congestionInfo || !congestionInfo.congested) return '';
    return '<div class="ct1542-alert-banner" role="status">' +
      '<span>' + esc(congestionInfo.warning) + '</span>' +
      '<span class="ct1542-badge" data-tone="ambar">' + congestionInfo.countIn7Days + ' partidos</span>' +
    '</div>';
  }

  return {
    renderKitSvg,
    renderHospitalCard,
    renderInjuryRiskCard,
    renderNamingCard,
    renderThirdKitCard,
    renderAgenciesCard,
    renderEventCard,
    renderFinanceCard,
    renderCongestionBanner
  };
});
