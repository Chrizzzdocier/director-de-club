/*!
 * Cancha de Tinta · R15.4.3 — Interfaz de paquetes de nombres.
 * Selector al crear partida, editor simple e importación local JSON/ZIP.
 */
(function (root) {
  'use strict';

  const NOTICE = 'Simulador independiente. Sin escudos ni fotografías. Los nombres de esta edición son propios del juego. Puedes editarlos en el dispositivo.';
  const PRIVACY = 'Si importas un archivo local, permanece solo en el dispositivo. Quien lo importa responde por su uso. Los paquetes importados no se envían a ningún servidor. El juego funciona sin conexión.';

  function core() {
    const c = root.CTNamePack;
    if (!c) throw new Error('Falta ct-namepack-core.js');
    return c;
  }
  function esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }

  function download(filename, data, type) {
    const blob = new Blob([data], { type: type || 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  function readFile(file) {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(r.result);
      r.onerror = () => reject(new Error('No se pudo leer el archivo'));
      if (/\.zip$/i.test(file.name)) r.readAsArrayBuffer(file);
      else r.readAsText(file);
    });
  }

  function mount(host, options) {
    const opts = options || {};
    const NP = core();
    const standard = opts.standardPack;
    let selected = opts.selectedId || 'ct-standard';
    let editor = null;
    let status = '';
    let pendingImport = null;
    const allowImport = !(root.CT_NAMEPACK_CONFIG && root.CT_NAMEPACK_CONFIG.allowPackImport === false);

    const wrap = document.createElement('section');
    wrap.className = 'ctnp-wrap';
    wrap.setAttribute('aria-label', 'Paquetes');
    host.appendChild(wrap);

    function packs() {
      const list = [{ id: 'ct-standard', name: 'Estándar', kind: 'standard', pack: standard }];
      if (allowImport) for (const p of NP.listLocalPacks()) list.push({ id: p.meta.id, name: p.meta.name, kind: p.meta.kind, pack: p });
      return list;
    }
    function currentPack() {
      return packs().find(p => p.id === selected)?.pack || standard;
    }

    function render() {
      const list = packs();
      wrap.innerHTML =
        '<header class="ctnp-head"><h2>' + esc(opts.title || 'Paquetes de datos') + '</h2><p class="ctnp-notice">' + esc(NOTICE) + '</p><p class="ctnp-notice">' + esc(PRIVACY) + '</p></header>' +
        '<div class="ctnp-list" role="listbox" aria-label="Paquetes">' +
        list.map(p => '<button type="button" class="ctnp-choice" role="option" data-pack="' + esc(p.id) + '" aria-pressed="' + (p.id === selected) + '"><span>' + esc(p.name) + '</span><small>' + esc(p.kind === 'standard' ? 'Estándar' : 'Local') + '</small></button>').join('') +
        '</div>' +
        '<div class="ctnp-actions">' +
        (allowImport ? '<label class="ctnp-file">Importar<input type="file" accept=".json,.zip,application/json,application/zip" hidden></label>' : '') +
        '<button type="button" data-act="edit">Editar</button>' +
        '<button type="button" data-act="apply">Aplicar</button>' +
        '<button type="button" data-act="restore">Restaurar</button>' +
        (opts.hideContinue ? '' : '<button type="button" class="ctnp-primary" data-act="continue">Continuar</button>') +
        '</div>' +
        '<p class="ctnp-status" role="status">' + esc(status) + '</p>' +
        (pendingImport ? '<div class="ctnp-confirm" role="dialog" aria-label="Confirmar"><p>El archivo permanece solo en el dispositivo. Quien lo importa responde por su uso.</p><button type="button" data-act="confirm">Confirmar</button><button type="button" data-act="cancel">Cancelar</button></div>' : '') +
        '<div class="ctnp-editor" hidden></div>';

      wrap.querySelectorAll('[data-pack]').forEach(btn => {
        btn.onclick = () => { selected = btn.dataset.pack; status = ''; render(); };
      });
      const file = wrap.querySelector('input[type=file]');
      if (file) file.onchange = async () => {
        const f = file.files && file.files[0];
        if (!f) return;
        try {
          const data = await readFile(f);
          const pack = await NP.importPackFile(f.name, data);
          if (pack.meta.kind === 'standard') pack.meta.kind = 'custom';
          if (pack.meta.id === 'ct-standard') pack.meta.id = 'custom-' + Date.now().toString(36);
          pendingImport = pack;
          status = '';
        } catch (e) {
          status = e && e.message ? e.message : 'No se pudo importar';
        }
        render();
      };
      const restoreBtn = wrap.querySelector('[data-act=restore]');
      if (restoreBtn) restoreBtn.onclick = () => {
        if (allowImport) {
          for (const p of NP.listLocalPacks()) NP.removeLocalPack(p.meta.id);
        }
        selected = 'ct-standard';
        pendingImport = null;
        if (opts.catalog && standard) {
          if (typeof NP.revertCatalog === 'function') NP.revertCatalog(opts.catalog);
          NP.applyPackToCatalog(opts.catalog, standard);
        }
        if (typeof opts.onRestore === 'function') opts.onRestore(standard);
        status = 'Estándar';
        render();
      };
      const confirmBtn = wrap.querySelector('[data-act=confirm]');
      if (confirmBtn) confirmBtn.onclick = () => {
        try {
          if (pendingImport && pendingImport.applyOnly) {
            const pack = pendingImport.pack;
            if (opts.catalog && pack) NP.applyPackToCatalog(opts.catalog, pack);
            if (typeof opts.onApply === 'function') opts.onApply(pack);
            status = 'Aplicado';
          } else {
            const saved = NP.saveLocalPack(pendingImport);
            selected = saved.meta.id;
            status = 'Importado';
          }
        } catch (e) { status = e.message || 'No se pudo importar'; }
        pendingImport = null;
        render();
      };
      const cancelBtn = wrap.querySelector('[data-act=cancel]');
      if (cancelBtn) cancelBtn.onclick = () => { pendingImport = null; status = ''; render(); };
      wrap.querySelector('[data-act=edit]').onclick = () => openEditor();
      wrap.querySelector('[data-act=apply]').onclick = () => {
        const pack = currentPack();
        if (allowImport && pack && pack.meta && pack.meta.kind !== 'standard' && !pendingImport) {
          pendingImport = { applyOnly: true, pack };
          render();
          return;
        }
        if (opts.catalog && pack) NP.applyPackToCatalog(opts.catalog, pack);
        if (typeof opts.onApply === 'function') opts.onApply(pack);
        status = 'Aplicado';
        render();
      };
      const contBtn = wrap.querySelector('[data-act=continue]'); if (contBtn) contBtn.onclick = () => {
        const pack = currentPack();
        if (typeof opts.onContinue === 'function') opts.onContinue(pack);
      };
    }

    function openEditor() {
      const pack = currentPack();
      editor = NP.createEditor(pack);
      const box = wrap.querySelector('.ctnp-editor');
      box.hidden = false;
      drawEditor('');
    }

    function drawEditor(query) {
      const box = wrap.querySelector('.ctnp-editor');
      const draft = editor.current();
      const q = String(query || '').trim().toLowerCase();
      const rows = [];
      for (const [id, name] of Object.entries(draft.clubs)) {
        const stadium = draft.stadiums[id] || '';
        const abbr = draft.abbrs[id] || '';
        if (!q || name.toLowerCase().includes(q) || stadium.toLowerCase().includes(q)) rows.push({ kind: 'club', id, name, stadium, abbr });
      }
      for (const [id, name] of Object.entries(draft.players)) {
        if (q && name.toLowerCase().includes(q)) rows.push({ kind: 'player', id, name });
      }
      const shown = rows.slice(0, 40);
      box.innerHTML =
        '<div class="ctnp-editor-bar">' +
        '<input type="search" class="ctnp-search" placeholder="Buscar" value="' + esc(query || '') + '" aria-label="Buscar">' +
        '<button type="button" data-ed="save">Guardar</button>' +
        '<button type="button" data-ed="export">Exportar</button>' +
        '<button type="button" data-ed="restore">Restaurar</button>' +
        '</div>' +
        '<div class="ctnp-rows">' + shown.map(r => {
          if (r.kind === 'player') return '<div class="ctnp-row"><label>Jugador<input data-kind="player" data-id="' + esc(r.id) + '" value="' + esc(r.name) + '"></label></div>';
          return '<div class="ctnp-row ctnp-club"><label>Club<input data-kind="club" data-id="' + esc(r.id) + '" value="' + esc(r.name) + '"></label>' +
            '<label>Estadio<input data-kind="stadium" data-id="' + esc(r.id) + '" value="' + esc(r.stadium) + '"></label>' +
            '<label>Sigla<input data-kind="abbr" data-id="' + esc(r.id) + '" value="' + esc(r.abbr) + '" maxlength="6"></label></div>';
        }).join('') + '</div>';
      const search = box.querySelector('.ctnp-search');
      search.oninput = () => { const v = search.value; drawEditor(v); const again = box.querySelector('.ctnp-search'); again.focus(); again.setSelectionRange(v.length, v.length); };
      box.querySelectorAll('input[data-kind]').forEach(inp => {
        inp.onchange = () => {
          try { editor.rename(inp.dataset.kind, inp.dataset.id, inp.value); status = ''; }
          catch (e) { status = e.message || 'Nombre no válido'; }
        };
      });
      box.querySelector('[data-ed=save]').onclick = () => {
        try {
          const saved = editor.saveAsCustom('Personalizado');
          selected = saved.meta.id;
          status = 'Guardado';
          render();
        } catch (e) { status = e.message || 'No se pudo guardar'; render(); }
      };
      box.querySelector('[data-ed=export]').onclick = () => download('paquete-nombres.json', editor.exportJSON());
      box.querySelector('[data-ed=restore]').onclick = () => { editor.restore(); drawEditor(search.value); };
    }

    render();
    return {
      getSelected() { return currentPack(); },
      destroy() { wrap.remove(); }
    };
  }

  root.CTNamePackUI = { mount, NOTICE };
  if (typeof module === 'object' && module.exports) module.exports = root.CTNamePackUI;
})(typeof globalThis !== 'undefined' ? globalThis : this);
