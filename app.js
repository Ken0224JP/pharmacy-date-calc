(() => {
  'use strict';

  // --- 日本の祝日データ（オフライン動作用 2025〜2030年） ---
  const HOLIDAYS = {
    // 2025
    '2025-01-01': '元日', '2025-01-13': '成人の日', '2025-02-11': '建国記念の日',
    '2025-02-23': '天皇誕生日', '2025-02-24': '振替休日', '2025-03-20': '春分の日',
    '2025-04-29': '昭和の日', '2025-05-03': '憲法記念日', '2025-05-04': 'みどりの日',
    '2025-05-05': 'こどもの日', '2025-05-06': '振替休日', '2025-07-21': '海の日',
    '2025-08-11': '山の日', '2025-09-15': '敬老の日', '2025-09-23': '秋分の日',
    '2025-10-13': 'スポーツの日', '2025-11-03': '文化の日', '2025-11-23': '勤労感謝の日',
    '2025-11-24': '振替休日',
    // 2026
    '2026-01-01': '元日', '2026-01-12': '成人の日', '2026-02-11': '建国記念の日',
    '2026-02-23': '天皇誕生日', '2026-03-20': '春分の日', '2026-04-29': '昭和の日',
    '2026-05-03': '憲法記念日', '2026-05-04': 'みどりの日', '2026-05-05': 'こどもの日',
    '2026-05-06': '振替休日', '2026-07-20': '海の日', '2026-08-11': '山の日',
    '2026-09-21': '敬老の日', '2026-09-22': '国民の休日', '2026-09-23': '秋分の日',
    '2026-10-12': 'スポーツの日', '2026-11-03': '文化の日', '2026-11-23': '勤労感謝の日',
    // 2027
    '2027-01-01': '元日', '2027-01-11': '成人の日', '2027-02-11': '建国記念の日',
    '2027-02-23': '天皇誕生日', '2027-03-21': '春分の日', '2027-03-22': '振替休日',
    '2027-04-29': '昭和の日', '2027-05-03': '憲法記念日', '2027-05-04': 'みどりの日',
    '2027-05-05': 'こどもの日', '2027-07-19': '海の日', '2027-08-11': '山の日',
    '2027-09-20': '敬老の日', '2027-09-23': '秋分の日', '2027-10-11': 'スポーツの日',
    '2027-11-03': '文化の日', '2027-11-23': '勤労感謝の日',
    // 2028
    '2028-01-01': '元日', '2028-01-10': '成人の日', '2028-02-11': '建国記念の日',
    '2028-02-23': '天皇誕生日', '2028-03-20': '春分の日', '2028-04-29': '昭和の日',
    '2028-05-03': '憲法記念日', '2028-05-04': 'みどりの日', '2028-05-05': 'こどもの日',
    '2028-07-17': '海の日', '2028-08-11': '山の日', '2028-09-18': '敬老の日',
    '2028-09-22': '秋分の日', '2028-10-09': 'スポーツの日', '2028-11-03': '文化の日',
    '2028-11-23': '勤労感謝の日',
    // 2029
    '2029-01-01': '元日', '2029-01-08': '成人の日', '2029-02-11': '建国記念の日',
    '2029-02-12': '振替休日', '2029-02-23': '天皇誕生日', '2029-03-20': '春分の日',
    '2029-04-29': '昭和の日', '2029-04-30': '振替休日', '2029-05-03': '憲法記念日',
    '2029-05-04': 'みどりの日', '2029-05-05': 'こどもの日', '2029-07-16': '海の日',
    '2029-08-11': '山の日', '2029-09-17': '敬老の日', '2029-09-23': '秋分の日',
    '2029-09-24': '振替休日', '2029-10-08': 'スポーツの日', '2029-11-03': '文化の日',
    '2029-11-23': '勤労感謝の日',
    // 2030
    '2030-01-01': '元日', '2030-01-14': '成人の日', '2030-02-11': '建国記念の日',
    '2030-02-23': '天皇誕生日', '2030-02-24': '振替休日', '2030-03-20': '春分の日',
    '2030-04-29': '昭和の日', '2030-05-03': '憲法記念日', '2030-05-04': 'みどりの日',
    '2030-05-05': 'こどもの日', '2030-05-06': '振替休日', '2030-07-15': '海の日',
    '2030-08-11': '山の日', '2030-08-12': '振替休日', '2030-09-16': '敬老の日',
    '2030-09-23': '秋分の日', '2030-10-14': 'スポーツの日', '2030-11-03': '文化の日',
    '2030-11-04': '振替休日', '2030-11-23': '勤労感謝の日'
  };

  const DOW = ['日', '月', '火', '水', '木', '金', '土'];
  const MS_PER_DAY = 86400000;

  // --- 日付ユーティリティ（UTC基準でDSTズレを防止） ---
  function getToday() {
    const now = new Date();
    return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  }

  function makeDate(y, m, d) {
    return new Date(Date.UTC(y, m, d));
  }

  function addDays(date, n) {
    return new Date(date.getTime() + n * MS_PER_DAY);
  }

  function formatISO(date) {
    const y = date.getUTCFullYear();
    const m = String(date.getUTCMonth() + 1).padStart(2, '0');
    const d = String(date.getUTCDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function isSameDate(a, b) {
    return a.getTime() === b.getTime();
  }

  // --- 曜日指定対応の計算ロジック ---
  function countActiveDaysInclusive(startDate, endDate, activeDows) {
    if (activeDows.size === 7) {
      return Math.round(Math.abs(endDate.getTime() - startDate.getTime()) / MS_PER_DAY) + 1;
    }
    const minT = Math.min(startDate.getTime(), endDate.getTime());
    const maxT = Math.max(startDate.getTime(), endDate.getTime());
    const totalDays = Math.round((maxT - minT) / MS_PER_DAY) + 1;
    const fullWeeks = Math.floor(totalDays / 7);
    const remainder = totalDays % 7;

    let count = fullWeeks * activeDows.size;
    const startDow = new Date(minT).getUTCDay();
    for (let i = 0; i < remainder; i++) {
      if (activeDows.has((startDow + i) % 7)) {
        count++;
      }
    }
    return count;
  }

  function findNthActiveDateForward(startDate, n, activeDows) {
    const count = Math.max(1, n);
    if (activeDows.size === 7) {
      return addDays(startDate, count - 1);
    }
    const perWeek = activeDows.size;
    const fullWeeks = Math.floor((count - 1) / perWeek);
    let remaining = count - fullWeeks * perWeek;
    let cur = addDays(startDate, fullWeeks * 7);

    while (remaining > 0) {
      if (activeDows.has(cur.getUTCDay())) {
        remaining--;
        if (remaining === 0) return cur;
      }
      cur = addDays(cur, 1);
    }
    return cur;
  }

  function findNthActiveDateBackward(endDate, n, activeDows) {
    const count = Math.max(1, n);
    if (activeDows.size === 7) {
      return addDays(endDate, -(count - 1));
    }
    const perWeek = activeDows.size;
    const fullWeeks = Math.floor((count - 1) / perWeek);
    let remaining = count - fullWeeks * perWeek;
    let cur = addDays(endDate, -fullWeeks * 7);

    while (remaining > 0) {
      if (activeDows.has(cur.getUTCDay())) {
        remaining--;
        if (remaining === 0) return cur;
      }
      cur = addDays(cur, -1);
    }
    return cur;
  }

  // --- アプリ状態 ---
  const today = getToday();
  const state = {
    startDate: today,
    endDate: today,
    days: 1,
    activeDows: new Set([0, 1, 2, 3, 4, 5, 6]),
    // 直近に操作した異なる2項目（末尾が最新）
    // 初期値は ['end', 'start'] にすることで、起動直後に「日数」を押すと「終了日」が計算される
    history: ['end', 'start'],
    resultField: 'days',
    activeCalTarget: 'start',
    viewYear: today.getUTCFullYear(),
    viewMonth: today.getUTCMonth()
  };

  // --- DOM参照 ---
  const el = {
    cardStart: document.getElementById('card-start'),
    cardDays: document.getElementById('card-days'),
    cardEnd: document.getElementById('card-end'),
    badgeStart: document.getElementById('badge-start'),
    badgeDays: document.getElementById('badge-days'),
    badgeEnd: document.getElementById('badge-end'),
    startYear: document.getElementById('display-start-year'),
    startMd: document.getElementById('display-start-md'),
    startDow: document.getElementById('display-start-dow'),
    endYear: document.getElementById('display-end-year'),
    endMd: document.getElementById('display-end-md'),
    endDow: document.getElementById('display-end-dow'),
    inputDays: document.getElementById('input-days'),
    tabStart: document.getElementById('tab-start'),
    tabEnd: document.getElementById('tab-end'),
    calMonthLabel: document.getElementById('cal-month-label'),
    calGrid: document.getElementById('cal-grid'),
    calPrev: document.getElementById('cal-prev'),
    calNext: document.getElementById('cal-next'),
    btnReset: document.getElementById('btn-reset'),
    weekdayButtons: document.querySelectorAll('.btn-weekday'),
    toast: document.getElementById('toast')
  };

  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.classList.remove('is-visible');
    }, 2200);
  }

  // --- 直近2項目連動ロジック ---
  function recordEdit(field) {
    if (state.history[1] === field) {
      return;
    }
    state.history = [state.history[1], field];
  }

  function getResultField() {
    const all = ['start', 'days', 'end'];
    return all.find(f => !state.history.includes(f));
  }

  function recalculate(editedField) {
    recordEdit(editedField);
    const target = getResultField();
    state.resultField = target;

    if (target === 'days') {
      if (state.startDate.getTime() > state.endDate.getTime()) {
        const tmp = state.startDate;
        state.startDate = state.endDate;
        state.endDate = tmp;
        showToast('開始日と終了日を自動で入れ替えました');
      }
      state.days = countActiveDaysInclusive(state.startDate, state.endDate, state.activeDows);
    } else if (target === 'end') {
      const targetDays = Math.max(1, state.days);
      state.days = targetDays;
      state.endDate = findNthActiveDateForward(state.startDate, targetDays, state.activeDows);
    } else if (target === 'start') {
      const targetDays = Math.max(1, state.days);
      state.days = targetDays;
      state.startDate = findNthActiveDateBackward(state.endDate, targetDays, state.activeDows);
    }

    render(true);
  }

  // --- 描画 ---
  function updateDateCard(date, yearEl, mdEl, dowEl) {
    const y = date.getUTCFullYear();
    const m = date.getUTCMonth() + 1;
    const d = date.getUTCDate();
    const dowIdx = date.getUTCDay();
    const holidayName = HOLIDAYS[formatISO(date)];

    yearEl.textContent = `${y}年`;
    mdEl.textContent = `${m}/${d}`;
    dowEl.textContent = holidayName ? `(${DOW[dowIdx]}・祝)` : `(${DOW[dowIdx]})`;

    dowEl.classList.remove('is-sun', 'is-sat');
    if (dowIdx === 0 || holidayName) {
      dowEl.classList.add('is-sun');
    } else if (dowIdx === 6) {
      dowEl.classList.add('is-sat');
    }
  }

  function updateBadge(badgeEl, isResult) {
    badgeEl.textContent = isResult ? '計算' : '指定';
    badgeEl.classList.toggle('is-calc', isResult);
    badgeEl.classList.toggle('is-spec', !isResult);
  }

  function triggerFlash(cardEl) {
    cardEl.classList.remove('flash');
    void cardEl.offsetWidth;
    cardEl.classList.add('flash');
  }

  function render(shouldFlash = false) {
    updateDateCard(state.startDate, el.startYear, el.startMd, el.startDow);
    updateDateCard(state.endDate, el.endYear, el.endMd, el.endDow);

    if (document.activeElement !== el.inputDays) {
      el.inputDays.value = state.days;
    }

    // カレンダー選択対象インジケーター
    el.cardStart.classList.toggle('is-active', state.activeCalTarget === 'start');
    el.cardEnd.classList.toggle('is-active', state.activeCalTarget === 'end');
    el.tabStart.classList.toggle('is-active', state.activeCalTarget === 'start');
    el.tabEnd.classList.toggle('is-active', state.activeCalTarget === 'end');

    // 指定 / 計算 バッジと枠スタイル
    const cardMap = { start: el.cardStart, days: el.cardDays, end: el.cardEnd };
    const badgeMap = { start: el.badgeStart, days: el.badgeDays, end: el.badgeEnd };

    Object.keys(cardMap).forEach((key) => {
      const isRes = state.resultField === key;
      cardMap[key].classList.toggle('is-result', isRes);
      updateBadge(badgeMap[key], isRes);
    });

    if (shouldFlash && cardMap[state.resultField]) {
      triggerFlash(cardMap[state.resultField]);
    }

    // 曜日ボタン状態
    el.weekdayButtons.forEach((btn) => {
      const dow = parseInt(btn.dataset.dow, 10);
      const isOn = state.activeDows.has(dow);
      btn.classList.toggle('is-on', isOn);
      btn.setAttribute('aria-pressed', String(isOn));
    });

    renderCalendar();
  }

  function renderCalendar() {
    const y = state.viewYear;
    const m = state.viewMonth;
    el.calMonthLabel.textContent = `${y}年 ${m + 1}月`;

    const firstDay = makeDate(y, m, 1);
    const startDow = firstDay.getUTCDay();
    const gridStart = addDays(firstDay, -startDow);

    const frag = document.createDocumentFragment();
    const todayNow = getToday();
    const isFiltered = state.activeDows.size < 7;

    for (let i = 0; i < 42; i++) {
      const cellDate = addDays(gridStart, i);
      const cellMonth = cellDate.getUTCMonth();
      const dowIdx = cellDate.getUTCDay();
      const iso = formatISO(cellDate);
      const isHoliday = Boolean(HOLIDAYS[iso]);
      const isActiveDow = state.activeDows.has(dowIdx);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cal-cell';
      btn.dataset.iso = iso;

      if (cellMonth !== m) btn.classList.add('is-outside');
      if (dowIdx === 0) btn.classList.add('is-sun');
      if (dowIdx === 6) btn.classList.add('is-sat');
      if (isHoliday) btn.classList.add('is-holiday');
      if (isSameDate(cellDate, todayNow)) btn.classList.add('is-today');
      if (isFiltered && !isActiveDow) btn.classList.add('is-off-dow');

      const t = cellDate.getTime();
      const ts = state.startDate.getTime();
      const te = state.endDate.getTime();
      const isStart = t === ts;
      const isEnd = t === te;

      if (t > ts && t < te) {
        btn.classList.add(isActiveDow ? 'in-range' : 'in-range-skip');
      }
      if (isStart) btn.classList.add('is-start');
      if (isEnd) btn.classList.add('is-end');

      const numSpan = document.createElement('span');
      numSpan.className = 'cal-num';
      numSpan.textContent = cellDate.getUTCDate();
      btn.appendChild(numSpan);

      if (isStart && isEnd) {
        const tag = document.createElement('span');
        tag.className = 'cal-tag';
        tag.textContent = '開始/終';
        btn.appendChild(tag);
      } else if (isStart) {
        const tag = document.createElement('span');
        tag.className = 'cal-tag';
        tag.textContent = '開始';
        btn.appendChild(tag);
      } else if (isEnd) {
        const tag = document.createElement('span');
        tag.className = 'cal-tag';
        tag.textContent = '終了';
        btn.appendChild(tag);
      }

      btn.addEventListener('click', () => onCalendarDateClick(cellDate));
      frag.appendChild(btn);
    }

    el.calGrid.innerHTML = '';
    el.calGrid.appendChild(frag);
  }

  // --- イベントハンドラ ---
  function setActiveCalTarget(target, jumpToDate = true) {
    state.activeCalTarget = target;
    if (jumpToDate) {
      const refDate = target === 'start' ? state.startDate : state.endDate;
      state.viewYear = refDate.getUTCFullYear();
      state.viewMonth = refDate.getUTCMonth();
    }
    render(false);
  }

  function onCalendarDateClick(date) {
    if (state.activeCalTarget === 'start') {
      state.startDate = date;
      state.viewYear = date.getUTCFullYear();
      state.viewMonth = date.getUTCMonth();
      recalculate('start');
    } else {
      state.endDate = date;
      state.viewYear = date.getUTCFullYear();
      state.viewMonth = date.getUTCMonth();
      recalculate('end');
    }
  }

  function applyDays(newDays) {
    const clamped = Math.max(1, Math.min(9999, Math.floor(newDays)));
    state.days = clamped;
    el.inputDays.value = clamped;
    recalculate('days');
    const refDate = state.resultField === 'start' ? state.startDate : state.endDate;
    state.viewYear = refDate.getUTCFullYear();
    state.viewMonth = refDate.getUTCMonth();
    renderCalendar();
  }

  el.cardStart.addEventListener('click', () => setActiveCalTarget('start'));
  el.cardEnd.addEventListener('click', () => setActiveCalTarget('end'));
  el.tabStart.addEventListener('click', () => setActiveCalTarget('start'));
  el.tabEnd.addEventListener('click', () => setActiveCalTarget('end'));

  el.inputDays.addEventListener('input', (e) => {
    const val = parseInt(e.target.value, 10);
    if (!Number.isNaN(val) && val >= 1) {
      state.days = Math.min(9999, val);
      recalculate('days');
    }
  });

  el.inputDays.addEventListener('blur', () => {
    el.inputDays.value = state.days;
  });

  document.querySelectorAll('.btn-preset').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyDays(parseInt(btn.dataset.days, 10));
    });
  });

  document.querySelectorAll('.btn-delta').forEach((btn) => {
    btn.addEventListener('click', () => {
      const delta = parseInt(btn.dataset.delta, 10);
      applyDays(state.days + delta);
    });
  });

  // 曜日トグル：変更時は常に開始日・終了日を固定し「日数」を再計算する
  el.weekdayButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const dow = parseInt(btn.dataset.dow, 10);
      if (state.activeDows.has(dow)) {
        if (state.activeDows.size <= 1) {
          showToast('最低1つの曜日を選択してください');
          return;
        }
        state.activeDows.delete(dow);
      } else {
        state.activeDows.add(dow);
      }

      state.history = ['start', 'end'];
      state.resultField = 'days';
      state.days = countActiveDaysInclusive(state.startDate, state.endDate, state.activeDows);
      el.inputDays.value = state.days;
      render(true);
    });
  });

  el.calPrev.addEventListener('click', () => {
    state.viewMonth -= 1;
    if (state.viewMonth < 0) {
      state.viewMonth = 11;
      state.viewYear -= 1;
    }
    renderCalendar();
  });

  el.calNext.addEventListener('click', () => {
    state.viewMonth += 1;
    if (state.viewMonth > 11) {
      state.viewMonth = 0;
      state.viewYear += 1;
    }
    renderCalendar();
  });

  el.btnReset.addEventListener('click', () => {
    const t = getToday();
    state.startDate = t;
    state.endDate = t;
    state.days = 1;
    state.activeDows = new Set([0, 1, 2, 3, 4, 5, 6]);
    state.history = ['end', 'start'];
    state.resultField = 'days';
    state.activeCalTarget = 'start';
    state.viewYear = t.getUTCFullYear();
    state.viewMonth = t.getUTCMonth();
    render(false);
    showToast('リセットしました');
  });

  // 初期描画
  render(false);

  // Service Worker 登録（相対パス）
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch((err) => {
        console.warn('Service Worker registration failed:', err);
      });
    });
  }
})();
