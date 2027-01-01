const STORAGE_KEY = 'tekhyat.mobile.controls.v1';
const CONTROL_SELECTORS = ['.whl', '.gas', '.brk', '.hrn', '.lgt', '.hnd', '.tun'];
const clamp = (n, low, high) => Math.max(low, Math.min(high, n));

function readSettings() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return {
      scale: clamp(Number(parsed.scale) || 1, 0.75, 1.4),
      opacity: clamp(Number(parsed.opacity) || 1, 0.45, 1),
      positions: parsed.positions && typeof parsed.positions === 'object' ? parsed.positions : {}
    };
  } catch {
    return { scale: 1, opacity: 1, positions: {} };
  }
}

function saveSettings(settings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch (error) {
    console.warn('[TEKHYAT Mobile] Unable to save control layout', error);
  }
}

function waitForRuntime(timeoutMs = 20000) {
  return new Promise((resolve, reject) => {
    const started = Date.now();
    const check = () => {
      if (window.__tekhyat && window.__tekhyat.game) {
        resolve(window.__tekhyat);
        return;
      }
      if (Date.now() - started > timeoutMs) {
        reject(new Error('TEKHYAT game runtime was not exposed in time'));
        return;
      }
      requestAnimationFrame(check);
    };
    check();
  });
}

function buildButton(label, action, className) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.dataset.tmAction = action;
  if (className) button.className = className;
  return button;
}

async function start() {
  const isAndroid = /Android/i.test(navigator.userAgent) ||
    (window.Capacitor && window.Capacitor.getPlatform?.() === 'android');
  if (!isAndroid) return;

  let runtime;
  try {
    runtime = await waitForRuntime();
    await Promise.resolve(runtime.ready).catch(() => {});
  } catch (error) {
    console.error('[TEKHYAT Mobile] Runtime initialization failed', error);
    return;
  }

  const uiRoot = document.getElementById('ui');
  const root = uiRoot && (uiRoot.classList.contains('phone') || uiRoot.classList.contains('istouch'))
    ? uiRoot
    : uiRoot?.querySelector('.phone, .istouch') || uiRoot;
  if (!root) return;

  root.classList.add('phone', 'istouch', 'tm-mobile-ready');
  const settings = readSettings();
  root.style.setProperty('--tm-control-scale', String(settings.scale));
  root.style.setProperty('--tm-control-opacity', String(settings.opacity));

  for (const selector of CONTROL_SELECTORS) {
    const element = root.querySelector(selector);
    if (!element) continue;
    const key = selector.slice(1);
    const saved = settings.positions[key] || { x: 0, y: 0 };
    element.style.setProperty('--tm-x', Number(saved.x || 0) + 'px');
    element.style.setProperty('--tm-y', Number(saved.y || 0) + 'px');
  }

  const trigger = buildButton('⚙ التحكم', 'open', 'tm-open');
  trigger.setAttribute('aria-label', 'إعدادات أزرار القيادة');
  const panel = document.createElement('section');
  panel.className = 'tm-panel';
  panel.hidden = true;
  panel.setAttribute('aria-label', 'تخصيص أزرار القيادة');

  const heading = document.createElement('strong');
  heading.textContent = 'تخصيص أزرار القيادة';
  const hint = document.createElement('p');
  hint.textContent = 'يمكنك تغيير حجم الأزرار وشفافيتها وسحبها إلى المكان المناسب.';
  const row1 = document.createElement('div');
  row1.className = 'tm-row';
  row1.append(
    buildButton('تصغير', 'smaller'),
    buildButton('تكبير', 'larger')
  );
  const row2 = document.createElement('div');
  row2.className = 'tm-row';
  row2.append(
    buildButton('شفافية أقل', 'opacity-down'),
    buildButton('شفافية أعلى', 'opacity-up')
  );
  const row3 = document.createElement('div');
  row3.className = 'tm-row';
  row3.append(
    buildButton('ترتيب الأزرار', 'edit', 'tm-primary'),
    buildButton('إعادة ضبط', 'reset')
  );
  const close = buildButton('إغلاق', 'close', 'tm-close');
  panel.append(heading, hint, row1, row2, row3, close);
  root.append(trigger, panel);

  let editing = false;
  let drag = null;

  function persist() {
    saveSettings(settings);
  }

  function applyScale() {
    root.style.setProperty('--tm-control-scale', String(settings.scale));
  }

  function applyOpacity() {
    root.style.setProperty('--tm-control-opacity', String(settings.opacity));
  }

  function toggleEdit() {
    editing = !editing;
    root.classList.toggle('tm-editing', editing);
    panel.querySelector('[data-tm-action="edit"]').textContent =
      editing ? 'إنهاء الترتيب' : 'ترتيب الأزرار';
    hint.textContent = editing
      ? 'اسحب أزرار القيادة الظاهرة ثم اضغط إنهاء الترتيب.'
      : 'يمكنك تغيير حجم الأزرار وشفافيتها وسحبها إلى المكان المناسب.';
    if (!editing) persist();
  }

  panel.addEventListener('click', event => {
    const action = event.target.closest('[data-tm-action]')?.dataset.tmAction;
    if (!action) return;
    if (action === 'close') {
      if (editing) toggleEdit();
      panel.hidden = true;
      return;
    }
    if (action === 'smaller') settings.scale = clamp(settings.scale - 0.1, 0.75, 1.4);
    if (action === 'larger') settings.scale = clamp(settings.scale + 0.1, 0.75, 1.4);
    if (action === 'opacity-down') settings.opacity = clamp(settings.opacity - 0.1, 0.45, 1);
    if (action === 'opacity-up') settings.opacity = clamp(settings.opacity + 0.1, 0.45, 1);
    if (action === 'edit') toggleEdit();
    if (action === 'reset') {
      settings.scale = 1;
      settings.opacity = 1;
      settings.positions = {};
      for (const selector of CONTROL_SELECTORS) {
        const element = root.querySelector(selector);
        if (element) {
          element.style.setProperty('--tm-x', '0px');
          element.style.setProperty('--tm-y', '0px');
        }
      }
      applyScale();
      applyOpacity();
      persist();
    }
    applyScale();
    applyOpacity();
    persist();
  });

  trigger.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
  });

  window.addEventListener('pointerdown', event => {
    if (!editing) return;
    const element = event.target.closest(CONTROL_SELECTORS.map(s => '.phone ' + s).join(','));
    if (!element || !root.contains(element)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const key = CONTROL_SELECTORS.find(s => element.matches(s))?.slice(1);
    if (!key) return;
    const base = settings.positions[key] || { x: 0, y: 0 };
    drag = {
      pointerId: event.pointerId,
      element,
      key,
      startX: event.clientX,
      startY: event.clientY,
      baseX: Number(base.x || 0),
      baseY: Number(base.y || 0)
    };
    try { element.setPointerCapture(event.pointerId); } catch {}
  }, true);

  window.addEventListener('pointermove', event => {
    if (!editing || !drag || drag.pointerId !== event.pointerId) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const x = clamp(drag.baseX + event.clientX - drag.startX, -innerWidth * 0.35, innerWidth * 0.35);
    const y = clamp(drag.baseY + event.clientY - drag.startY, -innerHeight * 0.35, innerHeight * 0.35);
    drag.element.style.setProperty('--tm-x', x + 'px');
    drag.element.style.setProperty('--tm-y', y + 'px');
    settings.positions[drag.key] = { x, y };
  }, true);

  const endDrag = event => {
    if (!drag || drag.pointerId !== event.pointerId) return;
    event.stopImmediatePropagation();
    drag = null;
    persist();
  };
  window.addEventListener('pointerup', endDrag, true);
  window.addEventListener('pointercancel', endDrag, true);

  window.addEventListener('blur', () => {
    if (editing) toggleEdit();
    drag = null;
  });

  window.__tekhyatMobile = {
    version: '0.2.0',
    ready: true,
    runtime,
    getSettings: () => JSON.parse(JSON.stringify(settings)),
    resetControls: () => panel.querySelector('[data-tm-action="reset"]').click()
  };
  console.info('[TEKHYAT Mobile] Touch layout extension ready');
}

start();
