(() => {
  const COINS_PER = 67;

  // ---------- Скины ----------
  const SKINS = [
    { id: 'default', name: 'Классика',      price: 0,    cls: 'skin-default', label: '67', desc: 'Стартовый скин.' },
    { id: '67',      name: 'Кнопка «67»',   price: 67,   cls: 'skin-67',      label: '67', desc: 'Просто число 67. Стильно.' },
    { id: 'candy',   name: 'Карамель',      price: 67,   cls: 'skin-candy',   label: '67', desc: 'Полосатая и сладкая.' },
    { id: 'ice',     name: 'Лёд',           price: 134,  cls: 'skin-ice',     label: '67', desc: 'Холодный и свежий.' },
    { id: 'gold',    name: 'Золото',        price: 201,  cls: 'skin-gold',    label: '67', desc: 'Для настоящих богачей.' },
    { id: 'neon',    name: 'Неон',          price: 268,  cls: 'skin-neon',    label: '67', desc: 'Светится в темноте.' },
    { id: 'lava',    name: 'Лава',          price: 335,  cls: 'skin-lava',    label: '67', desc: 'Горячо! Осторожно.' },
    { id: 'matrix',  name: 'Матрица',       price: 402,  cls: 'skin-matrix',  label: '67', desc: 'Следуй за белым кроликом.' },
    { id: 'snow',    name: 'Снег',          price: 469,  cls: 'skin-snow',    label: '67', desc: 'Мягкий и зимний.' },
    { id: 'galaxy',  name: 'Галактика',     price: 536,  cls: 'skin-galaxy',  label: '67', desc: 'Целая вселенная в кнопке.' },
    { id: 'void',    name: 'Бездна',        price: 603,  cls: 'skin-void',    label: '67', desc: 'Смотрит прямо в тебя.' },
    { id: 'rainbow', name: 'Радуга',        price: 670,  cls: 'skin-rainbow', label: '67', desc: 'Переливается всеми цветами.' },
    { id: 'big',     name: 'Мега 67',       price: 6767, cls: 'skin-gold',    label: '67', desc: 'Огромная цель. Огромный скин.', big: true },
  ];

  // ---------- Достижения ----------
  // type: taps | coins | skins | perMinute | coinsEarned | maxClickStreak
  const ACHIEVEMENTS = [
    { id: 'tap1',      name: 'Первый шаг',        desc: 'Сделай 1 тап',                      icon: '👆', type: 'taps', target: 1 },
    { id: 'tap67',     name: 'Шестьдесят семь',   desc: 'Сделай 67 тапов',                   icon: '🔢', type: 'taps', target: 67 },
    { id: 'tap667',    name: 'Почти 700',         desc: 'Сделай 667 тапов',                  icon: '💪', type: 'taps', target: 667 },
    { id: 'tap6767',   name: 'Мастер клика',      desc: 'Сделай 6 767 тапов',                icon: '🏆', type: 'taps', target: 6767 },
    { id: 'tap67676',  name: 'Легенда 67',        desc: 'Сделай 67 676 тапов',               icon: '👑', type: 'taps', target: 67676 },

    { id: 'coin1',     name: 'Первая монета',     desc: 'Заработай 1 монету',                icon: '🪙', type: 'coinsEarned', target: 1 },
    { id: 'coin67',    name: 'Кошелёк',           desc: 'Заработай 67 монет',                icon: '💰', type: 'coinsEarned', target: 67 },
    { id: 'coin676',   name: 'Богач',             desc: 'Заработай 676 монет',               icon: '💎', type: 'coinsEarned', target: 676 },
    { id: 'coin6767',  name: 'Магнат',            desc: 'Заработай 6 767 монет',             icon: '🏦', type: 'coinsEarned', target: 6767 },

    { id: 'skin2',     name: 'Модник',            desc: 'Купи 2 скина',                      icon: '🎨', type: 'skins', target: 2 },
    { id: 'skin5',     name: 'Коллекционер',      desc: 'Купи 5 скинов',                     icon: '🖼️', type: 'skins', target: 5 },
    { id: 'skin10',    name: 'Гардероб',          desc: 'Купи 10 скинов',                    icon: '👗', type: 'skins', target: 10 },

    { id: 'apm67',     name: 'Ровно 67',          desc: 'Сделай 67 тапов за минуту',         icon: '⏱️', type: 'perMinute', target: 67 },
    { id: 'apm670',    name: 'Скорость света',    desc: 'Сделай 670 тапов за минуту',        icon: '⚡', type: 'perMinute', target: 670 },

    { id: 'streak67',  name: 'Без остановки',     desc: 'Тапни 67 раз подряд без паузы',     icon: '🔥', type: 'maxClickStreak', target: 67 },
    { id: 'streak670', name: 'Несгибаемый',       desc: 'Тапни 670 раз подряд без паузы',    icon: '🌋', type: 'maxClickStreak', target: 670 },
  ];

  // ---------- Состояние ----------
  const DEFAULT_STATE = {
    taps: 0,
    coins: 0,
    progress: 0,
    coinsEarned: 0,
    owned: ['default'],
    equipped: 'default',
    unlocked: [],
    maxClickStreak: 0,
    clickStreak: 0,
    lastClickAt: 0,
    minuteTaps: [],
    bestPerMinute: 0,
    startedAt: Date.now(),
  };

  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem('clicker67');
      if (raw) return { ...DEFAULT_STATE, ...JSON.parse(raw) };
    } catch (e) {}
    return { ...DEFAULT_STATE };
  }
  function save() {
    localStorage.setItem('clicker67', JSON.stringify(state));
  }

  // ---------- DOM ----------
  const els = {
    taps: document.getElementById('taps'),
    coins: document.getElementById('coins'),
    progress: document.getElementById('progress'),
    bigBtn: document.getElementById('bigBtn'),
    btnLabel: document.getElementById('btnLabel'),
    floatLayer: document.getElementById('floatLayer'),
    shopGrid: document.getElementById('shopGrid'),
    achGrid: document.getElementById('achGrid'),
    statsBox: document.getElementById('statsBox'),
    toast: document.getElementById('toast'),
    resetBtn: document.getElementById('resetBtn'),
  };

  let toastTimer = null;
  function toast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove('show'), 2200);
  }

  // ---------- Рендер верха ----------
  function renderHud() {
    els.taps.textContent = fmt(state.taps);
    els.coins.textContent = fmt(state.coins);
    els.progress.textContent = `${state.progress}/${COINS_PER}`;
  }
  function fmt(n) { return n.toLocaleString('ru-RU'); }

  // ---------- Применение скина ----------
  function applySkin() {
    const skin = SKINS.find(s => s.id === state.equipped) || SKINS[0];
    els.bigBtn.className = 'big-btn ' + skin.cls;
    els.btnLabel.textContent = skin.label;
    els.bigBtn.style.width = skin.big ? 'min(82vw, 360px)' : '';
  }

  // ---------- Тап ----------
  const TAP_TIMEOUT = 600; // мс — пауза, после которой серия сбрасывается

  els.bigBtn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    const now = Date.now();

    // серия
    if (now - state.lastClickAt <= TAP_TIMEOUT) {
      state.clickStreak++;
    } else {
      state.clickStreak = 1;
    }
    state.lastClickAt = now;
    if (state.clickStreak > state.maxClickStreak) state.maxClickStreak = state.clickStreak;

    // окно в минуту
    state.minuteTaps.push(now);
    const cutoff = now - 60000;
    state.minuteTaps = state.minuteTaps.filter(t => t >= cutoff);
    const perMinute = state.minuteTaps.length;
    if (perMinute > state.bestPerMinute) state.bestPerMinute = perMinute;

    // тап
    state.taps++;
    state.progress++;
    if (state.progress >= COINS_PER) {
      state.progress -= COINS_PER;
      state.coins++;
      state.coinsEarned++;
      floatText('+1 🪙', e);
    } else {
      floatText('+1', e);
    }

    // визуальный отклик
    els.bigBtn.animate(
      [{ transform: 'scale(.94)' }, { transform: 'scale(1)' }],
      { duration: 120, easing: 'ease-out' }
    );

    checkAchievements();
    renderHud();
    save();
  });

  function floatText(txt, ev) {
    const rect = els.floatLayer.getBoundingClientRect();
    const el = document.createElement('div');
    el.className = 'float-txt';
    el.textContent = txt;
    el.style.left = (ev.clientX - rect.left) + 'px';
    el.style.top = (ev.clientY - rect.top) + 'px';
    els.floatLayer.appendChild(el);
    setTimeout(() => el.remove(), 950);
  }

  // ---------- Достижения ----------
  function metricValue(type) {
    switch (type) {
      case 'taps': return state.taps;
      case 'coins': return state.coins;
      case 'coinsEarned': return state.coinsEarned;
      case 'skins': return state.owned.length;
      case 'perMinute': return state.bestPerMinute;
      case 'maxClickStreak': return state.maxClickStreak;
      default: return 0;
    }
  }

  function checkAchievements() {
    for (const a of ACHIEVEMENTS) {
      if (state.unlocked.includes(a.id)) continue;
      if (metricValue(a.type) >= a.target) {
        state.unlocked.push(a.id);
        toast(`🏅 Достижение: ${a.name}`);
      }
    }
    renderAchievements();
  }

  function renderAchievements() {
    els.achGrid.innerHTML = '';
    for (const a of ACHIEVEMENTS) {
      const done = state.unlocked.includes(a.id);
      const val = Math.min(metricValue(a.type), a.target);
      const card = document.createElement('div');
      card.className = 'card ach-card' + (done ? ' done' : ' locked');
      card.innerHTML = `
        <div class="badge">${done ? a.icon : '🔒'}</div>
        <div class="name">${a.name}</div>
        <div class="desc">${a.desc}</div>
        <div class="prog ${done ? 'done' : ''}">${done ? 'Получено' : `${fmt(val)} / ${fmt(a.target)}`}</div>
      `;
      els.achGrid.appendChild(card);
    }
  }

  // ---------- Магазин ----------
  function renderShop() {
    els.shopGrid.innerHTML = '';
    for (const s of SKINS) {
      const owned = state.owned.includes(s.id);
      const equipped = state.equipped === s.id;
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <div class="preview ${s.cls}">${s.label}</div>
        <div class="name">${s.name}</div>
        <div class="desc">${s.desc}</div>
        <button data-id="${s.id}" class="${equipped ? 'equipped' : owned ? 'owned' : ''}">
          ${equipped ? 'Надето' : owned ? 'Надеть' : `Купить · ${fmt(s.price)} 🪙`}
        </button>
      `;
      els.shopGrid.appendChild(card);
    }

    els.shopGrid.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const skin = SKINS.find(s => s.id === id);
        if (!skin) return;

        if (state.owned.includes(id)) {
          state.equipped = id;
        } else {
          if (state.coins < skin.price) {
            toast('Недостаточно монет 🪙');
            return;
          }
          state.coins -= skin.price;
          state.owned.push(id);
          state.equipped = id;
          toast(`Куплен скин: ${skin.name}`);
          checkAchievements();
        }
        applySkin();
        renderShop();
        renderHud();
        save();
      });
    });
  }

  // ---------- Статистика ----------
  function renderStats() {
    const mins = Math.floor((Date.now() - state.startedAt) / 60000);
    els.statsBox.innerHTML = `
      <div><span>Всего тапов</span><br><b>${fmt(state.taps)}</b></div>
      <div><span>Монет сейчас</span><br><b>${fmt(state.coins)}</b></div>
      <div><span>Монет заработано</span><br><b>${fmt(state.coinsEarned)}</b></div>
      <div><span>Скинов куплено</span><br><b>${fmt(state.owned.length)} / ${SKINS.length}</b></div>
      <div><span>Достижений</span><br><b>${fmt(state.unlocked.length)} / ${ACHIEVEMENTS.length}</b></div>
      <div><span>Лучший тап/мин</span><br><b>${fmt(state.bestPerMinute)}</b></div>
      <div><span>Макс. серия</span><br><b>${fmt(state.maxClickStreak)}</b></div>
      <div><span>В игре</span><br><b>${mins} мин</b></div>
    `;
  }

  // ---------- Табы ----------
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById('tab-' + tab.dataset.tab).classList.add('active');
      if (tab.dataset.tab === 'stats') renderStats();
    });
  });

  // ---------- Сброс ----------
  els.resetBtn.addEventListener('click', () => {
    if (!confirm('Точно сбросить весь прогресс?')) return;
    localStorage.removeItem('clicker67');
    state = { ...DEFAULT_STATE };
    applySkin();
    renderHud();
    renderShop();
    renderAchievements();
    renderStats();
    toast('Прогресс сброшен');
  });

  // ---------- Периодическое обновление таймера серии ----------
  setInterval(() => {
    if (Date.now() - state.lastClickAt > TAP_TIMEOUT && state.clickStreak !== 0) {
      state.clickStreak = 0;
    }
    // подчищаем окно минуты даже без тапов
    const cutoff = Date.now() - 60000;
    if (state.minuteTaps.length && state.minuteTaps[0] < cutoff) {
      state.minuteTaps = state.minuteTaps.filter(t => t >= cutoff);
    }
  }, 1000);

  // ---------- Старт ----------
  applySkin();
  renderHud();
  renderShop();
  renderAchievements();
  renderStats();
  checkAchievements();
  save();

  // периодически обновляем статистику, если открыт таб
  setInterval(() => {
    if (document.getElementById('tab-stats').classList.contains('active')) renderStats();
  }, 1000);
})();
