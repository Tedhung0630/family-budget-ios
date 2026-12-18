(() => {
  'use strict';

  const STORAGE_KEY = 'home_ledger_ios_v1';
  const THEME_KEY = 'home_ledger_ios_theme';

  const EMOJI_CHOICES = [
    '🍱', '🚇', '🛍️', '🏠', '🏥', '📚', '🎬', '☕',
    '🐾', '✈️', '🎁', '📱', '💼', '💰', '📈', '💡',
    '🧾', '🏋️', '👶', '🚗', '🔧'
  ];

  const COLOR_CHOICES = [
    '#FF9500', '#007AFF', '#FF2D55', '#5856D6',
    '#34C759', '#30B0C7', '#AF52DE', '#FF3B30',
    '#A2845E', '#64D2FF', '#FF6482', '#8E8E93'
  ];

  const DEFAULT_CATEGORIES = [
    { id: 'cat_food', name: '餐飲', type: 'expense', icon: '🍱', color: '#FF9500' },
    { id: 'cat_transport', name: '交通', type: 'expense', icon: '🚇', color: '#007AFF' },
    { id: 'cat_shopping', name: '購物', type: 'expense', icon: '🛍️', color: '#FF2D55' },
    { id: 'cat_housing', name: '居住水電', type: 'expense', icon: '🏠', color: '#5856D6' },
    { id: 'cat_health', name: '醫療保健', type: 'expense', icon: '🏥', color: '#30B0C7' },
    { id: 'cat_edu', name: '親子教育', type: 'expense', icon: '📚', color: '#AF52DE' },
    { id: 'cat_fun', name: '娛樂休閒', type: 'expense', icon: '🎬', color: '#FF6482' },
    { id: 'cat_other_exp', name: '其他支出', type: 'expense', icon: '🧾', color: '#8E8E93' },
    { id: 'cat_salary', name: '薪資', type: 'income', icon: '💼', color: '#34C759' },
    { id: 'cat_bonus', name: '獎金', type: 'income', icon: '💰', color: '#30B0C7' },
    { id: 'cat_invest', name: '投資理財', type: 'income', icon: '📈', color: '#007AFF' },
    { id: 'cat_side', name: '副業兼職', type: 'income', icon: '💡', color: '#FF9500' }
  ];

  function createDemoData() {
    const now = new Date();
    const curY = now.getFullYear();
    const curM = now.getMonth() + 1;

    function ymOffset(offset) {
      const d = new Date(curY, curM - 1 + offset, 1);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    }

    const m0 = ymOffset(0);
    const m1 = ymOffset(-1);
    const m2 = ymOffset(-2);
    const m3 = ymOffset(-3);
    const m4 = ymOffset(-4);
    const m5 = ymOffset(-5);

    const transactions = [
      // Current month (m0) — realistic Taiwan daily household items
      { id: 'tx_1', type: 'income', categoryId: 'cat_salary', amount: 68000, date: `${m0}-05`, member: '爸爸', note: '本月薪資入帳' },
      { id: 'tx_2', type: 'income', categoryId: 'cat_salary', amount: 52000, date: `${m0}-05`, member: '媽媽', note: '本月薪資入帳' },
      { id: 'tx_3', type: 'income', categoryId: 'cat_invest', amount: 4200, date: `${m0}-10`, member: '家庭共用', note: 'ETF 季度配息' },
      { id: 'tx_4', type: 'expense', categoryId: 'cat_housing', amount: 18500, date: `${m0}-02`, member: '家庭共用', note: '家庭房貸與管理費' },
      { id: 'tx_5', type: 'expense', categoryId: 'cat_housing', amount: 2380, date: `${m0}-08`, member: '家庭共用', note: '水電瓦斯費' },
      { id: 'tx_6', type: 'expense', categoryId: 'cat_food', amount: 145, date: `${m0}-14`, member: '自己', note: '早餐：起司蛋餅＋溫豆漿' },
      { id: 'tx_7', type: 'expense', categoryId: 'cat_transport', amount: 1200, date: `${m0}-01`, member: '爸爸', note: 'TPASS 北北基桃通勤月票' },
      { id: 'tx_8', type: 'expense', categoryId: 'cat_transport', amount: 1200, date: `${m0}-01`, member: '媽媽', note: 'TPASS 通勤月票' },
      { id: 'tx_9', type: 'expense', categoryId: 'cat_transport', amount: 1480, date: `${m0}-09`, member: '家庭共用', note: '週末出遊加油費' },
      { id: 'tx_10', type: 'expense', categoryId: 'cat_food', amount: 3420, date: `${m0}-07`, member: '家庭共用', note: '全聯與好市多生鮮採買' },
      { id: 'tx_11', type: 'expense', categoryId: 'cat_food', amount: 2850, date: `${m0}-12`, member: '家庭共用', note: '週末家庭聚餐' },
      { id: 'tx_12', type: 'expense', categoryId: 'cat_food', amount: 4120, date: `${m0}-15`, member: '媽媽', note: '平日午餐與水果採買' },
      { id: 'tx_13', type: 'expense', categoryId: 'cat_shopping', amount: 4680, date: `${m0}-06`, member: '媽媽', note: '冬季保暖外套與日用品' },
      { id: 'tx_14', type: 'expense', categoryId: 'cat_shopping', amount: 3950, date: `${m0}-13`, member: '爸爸', note: '除濕機濾網與家電配件' },
      { id: 'tx_15', type: 'expense', categoryId: 'cat_edu', amount: 5200, date: `${m0}-04`, member: '孩子', note: '英文與才藝班月費' },
      { id: 'tx_16', type: 'expense', categoryId: 'cat_health', amount: 950, date: `${m0}-11`, member: '孩子', note: '小兒科看診與常備藥' },
      { id: 'tx_17', type: 'expense', categoryId: 'cat_fun', amount: 1680, date: `${m0}-14`, member: '家庭共用', note: '電影票與爆米花' },

      // Previous 5 months for rich 6-month trend chart
      { id: 'tx_h1', type: 'income', categoryId: 'cat_salary', amount: 120000, date: `${m1}-05`, member: '家庭共用', note: '家庭月薪合計' },
      { id: 'tx_h2', type: 'expense', categoryId: 'cat_housing', amount: 20800, date: `${m1}-03`, member: '家庭共用', note: '房貸與水電' },
      { id: 'tx_h3', type: 'expense', categoryId: 'cat_food', amount: 12600, date: `${m1}-15`, member: '家庭共用', note: '月度餐飲採買' },
      { id: 'tx_h4', type: 'expense', categoryId: 'cat_shopping', amount: 7800, date: `${m1}-19`, member: '家庭共用', note: '雙11生活日用品囤貨' },
      { id: 'tx_h5', type: 'expense', categoryId: 'cat_transport', amount: 3600, date: `${m1}-22`, member: '家庭共用', note: '通勤與油資' },
      { id: 'tx_h6', type: 'expense', categoryId: 'cat_edu', amount: 5200, date: `${m1}-06`, member: '孩子', note: '才藝班月費' },

      { id: 'tx_h7', type: 'income', categoryId: 'cat_salary', amount: 120000, date: `${m2}-05`, member: '家庭共用', note: '家庭月薪合計' },
      { id: 'tx_h8', type: 'income', categoryId: 'cat_bonus', amount: 15000, date: `${m2}-15`, member: '爸爸', note: '季績效獎金' },
      { id: 'tx_h9', type: 'expense', categoryId: 'cat_housing', amount: 21200, date: `${m2}-03`, member: '家庭共用', note: '房貸與電費' },
      { id: 'tx_h10', type: 'expense', categoryId: 'cat_food', amount: 11800, date: `${m2}-18`, member: '家庭共用', note: '餐飲支出' },
      { id: 'tx_h11', type: 'expense', categoryId: 'cat_fun', amount: 9400, date: `${m2}-20`, member: '家庭共用', note: '國慶連假宜蘭旅行' },
      { id: 'tx_h12', type: 'expense', categoryId: 'cat_edu', amount: 5200, date: `${m2}-06`, member: '孩子', note: '才藝班月費' },

      { id: 'tx_h13', type: 'income', categoryId: 'cat_salary', amount: 118000, date: `${m3}-05`, member: '家庭共用', note: '家庭月薪合計' },
      { id: 'tx_h14', type: 'expense', categoryId: 'cat_housing', amount: 22100, date: `${m3}-03`, member: '家庭共用', note: '房貸與夏季電費' },
      { id: 'tx_h15', type: 'expense', categoryId: 'cat_food', amount: 12200, date: `${m3}-16`, member: '家庭共用', note: '中秋烤肉與餐飲' },
      { id: 'tx_h16', type: 'expense', categoryId: 'cat_edu', amount: 11500, date: `${m3}-02`, member: '孩子', note: '開學學雜費與教材' },
      { id: 'tx_h17', type: 'expense', categoryId: 'cat_transport', amount: 3400, date: `${m3}-20`, member: '家庭共用', note: '通勤與保養' },

      { id: 'tx_h18', type: 'income', categoryId: 'cat_salary', amount: 118000, date: `${m4}-05`, member: '家庭共用', note: '家庭月薪合計' },
      { id: 'tx_h19', type: 'income', categoryId: 'cat_side', amount: 8500, date: `${m4}-21`, member: '媽媽', note: '設計接案收入' },
      { id: 'tx_h20', type: 'expense', categoryId: 'cat_housing', amount: 21900, date: `${m4}-03`, member: '家庭共用', note: '房貸與電費' },
      { id: 'tx_h21', type: 'expense', categoryId: 'cat_food', amount: 13100, date: `${m4}-14`, member: '家庭共用', note: '父親節聚餐與餐飲' },
      { id: 'tx_h22', type: 'expense', categoryId: 'cat_shopping', amount: 5600, date: `${m4}-18`, member: '家庭共用', note: '居家用品採買' },
      { id: 'tx_h23', type: 'expense', categoryId: 'cat_edu', amount: 5200, date: `${m4}-06`, member: '孩子', note: '暑期營隊與才藝' },

      { id: 'tx_h24', type: 'income', categoryId: 'cat_salary', amount: 118000, date: `${m5}-05`, member: '家庭共用', note: '家庭月薪合計' },
      { id: 'tx_h25', type: 'expense', categoryId: 'cat_housing', amount: 21500, date: `${m5}-03`, member: '家庭共用', note: '房貸與水電' },
      { id: 'tx_h26', type: 'expense', categoryId: 'cat_food', amount: 11400, date: `${m5}-15`, member: '家庭共用', note: '餐飲採買' },
      { id: 'tx_h27', type: 'expense', categoryId: 'cat_transport', amount: 3900, date: `${m5}-19`, member: '家庭共用', note: '高鐵與通勤' },
      { id: 'tx_h28', type: 'expense', categoryId: 'cat_fun', amount: 6800, date: `${m5}-25`, member: '家庭共用', note: '暑假親子出遊' }
    ];

    return {
      version: 1,
      categories: DEFAULT_CATEGORIES.map((c) => ({ ...c })),
      budgets: {
        total: 52000,
        categories: {
          cat_food: 12000,
          cat_transport: 4000,
          cat_shopping: 7000, // 4680 + 3950 = 8630 -> overspent!
          cat_housing: 22000, // 20880 -> 95% warning!
          cat_health: 2000,
          cat_edu: 6000,
          cat_fun: 3000
        }
      },
      transactions
    };
  }

  // App State
  let data = loadData();
  let currentTab = 'overview';
  let currentMonth = getTodayMonth();
  let txFilterType = 'all';
  let txFilterCategory = 'all';
  let txFilterKeyword = '';
  let trendChartMode = 'line';
  let settingsCatTab = 'expense';

  // Modal temp states
  let modalTxType = 'expense';
  let modalTxCatId = '';
  let modalCatType = 'expense';
  let modalCatIcon = EMOJI_CHOICES[0];
  let modalCatColor = COLOR_CHOICES[0];

  // Chart.js instances
  let pieChartInstance = null;
  let trendChartInstance = null;

  function getTodayMonth() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  }

  function getTodayDate() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.categories) && Array.isArray(parsed.transactions)) {
          parsed.budgets = parsed.budgets || { total: 50000, categories: {} };
          parsed.budgets.categories = parsed.budgets.categories || {};
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Failed to load saved data, initializing demo data:', e);
    }
    const demo = createDemoData();
    saveData(demo);
    return demo;
  }

  function saveData(target = data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(target));
  }

  function fmtMoney(num) {
    const abs = Math.abs(Math.round(num));
    const formatted = abs.toLocaleString('zh-TW');
    return `${num < 0 ? '-' : ''}NT$${formatted}`;
  }

  function fmtMonthTitle(ym) {
    const [y, m] = ym.split('-');
    return `${y}年${parseInt(m, 10)}月`;
  }

  function shiftMonth(ym, delta) {
    const [y, m] = ym.split('-').map(Number);
    const d = new Date(y, m - 1 + delta, 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  }

  function getCategoryById(id) {
    return (
      data.categories.find((c) => c.id === id) || {
        id: 'unknown',
        name: '未分類',
        type: 'expense',
        icon: '🧾',
        color: '#8E8E93'
      }
    );
  }

  function getMonthTransactions(ym = currentMonth) {
    return data.transactions
      .filter((t) => t.date && t.date.startsWith(ym))
      .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  }

  function computeMonthSummary(ym = currentMonth) {
    const list = getMonthTransactions(ym);
    let income = 0;
    let expense = 0;
    const byCategory = {};

    for (const tx of list) {
      if (tx.type === 'income') {
        income += Number(tx.amount) || 0;
      } else {
        const amt = Number(tx.amount) || 0;
        expense += amt;
        byCategory[tx.categoryId] = (byCategory[tx.categoryId] || 0) + amt;
      }
    }
    const balance = income - expense;
    const savingsRate = income > 0 ? Math.round((balance / income) * 100) : 0;
    return { list, income, expense, balance, savingsRate, byCategory };
  }

  function computeBudgetAlerts(summary) {
    const alerts = [];
    const totalBudget = Number(data.budgets.total) || 0;
    if (totalBudget > 0) {
      const pct = (summary.expense / totalBudget) * 100;
      if (pct > 100) {
        alerts.push({
          level: 'danger',
          text: `每月總預算已超支 ${fmtMoney(summary.expense - totalBudget)}（已用 ${Math.round(pct)}%）`
        });
      } else if (pct >= 80) {
        alerts.push({
          level: 'warning',
          text: `每月總預算已使用 ${Math.round(pct)}%，剩餘 ${fmtMoney(totalBudget - summary.expense)}`
        });
      }
    }

    const expCats = data.categories.filter((c) => c.type === 'expense');
    for (const cat of expCats) {
      const limit = Number(data.budgets.categories[cat.id]) || 0;
      if (limit <= 0) continue;
      const spent = summary.byCategory[cat.id] || 0;
      const pct = (spent / limit) * 100;
      if (pct > 100) {
        alerts.push({
          level: 'danger',
          text: `「${cat.name}」超支 ${fmtMoney(spent - limit)}（${Math.round(pct)}%）`
        });
      } else if (pct >= 80) {
        alerts.push({
          level: 'warning',
          text: `「${cat.name}」達預算 ${Math.round(pct)}%`
        });
      }
    }
    return alerts;
  }

  function showToast(msg) {
    const el = document.getElementById('ios-toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ===== RENDERERS =====
  function renderAll() {
    document.getElementById('month-input').value = currentMonth;
    document.getElementById('month-display').textContent = fmtMonthTitle(currentMonth);

    const summary = computeMonthSummary(currentMonth);
    const alerts = computeBudgetAlerts(summary);

    // Budget tab alert dot
    const dot = document.getElementById('budget-tab-dot');
    dot.classList.toggle('hidden', alerts.length === 0);

    renderOverview(summary, alerts);
    renderTransactionsTab();
    renderBudgetsTab(summary);
    renderSettingsCategories();

    if (currentTab === 'analytics') {
      renderAnalyticsCharts(summary);
    }
  }

  function renderOverview(summary, alerts) {
    document.getElementById('stat-balance').textContent = fmtMoney(summary.balance);
    document.getElementById('stat-income').textContent = fmtMoney(summary.income);
    document.getElementById('stat-expense').textContent = fmtMoney(summary.expense);

    const rateEl = document.getElementById('stat-savings-rate');
    rateEl.textContent = `儲蓄率 ${summary.savingsRate}%`;
    rateEl.classList.toggle('negative', summary.savingsRate < 0);

    // Total Budget Bar
    const totalBudget = Number(data.budgets.total) || 0;
    const pct = totalBudget > 0 ? Math.round((summary.expense / totalBudget) * 100) : 0;
    document.getElementById('hero-budget-text').textContent =
      totalBudget > 0 ? `${fmtMoney(summary.expense)} / ${fmtMoney(totalBudget)} (${pct}%)` : '尚未設定總預算';

    const fill = document.getElementById('hero-budget-fill');
    fill.style.width = `${Math.min(pct, 100)}%`;
    fill.className = 'progress-fill ' + (pct > 100 ? 'over' : pct >= 80 ? 'warn' : 'safe');

    // Alert Banner
    const banner = document.getElementById('overspend-banner');
    if (alerts.length > 0) {
      const hasDanger = alerts.some((a) => a.level === 'danger');
      banner.className = `alert-banner ${hasDanger ? 'danger' : 'warning'}`;
      banner.innerHTML = `
        <span style="font-size:18px;line-height:1.1;">${hasDanger ? '⚠️' : '🔔'}</span>
        <div>
          <strong>${hasDanger ? '預算超支警示' : '預算接近上限提醒'}</strong>
          <div style="margin-top:2px;">${alerts.slice(0, 2).map((a) => escapeHtml(a.text)).join('；')}${alerts.length > 2 ? ` 等 ${alerts.length} 項` : ''}</div>
        </div>
      `;
    } else {
      banner.classList.add('hidden');
    }

    // Quick Shortcuts
    const shortcutsEl = document.getElementById('quick-shortcuts');
    const expCats = data.categories.filter((c) => c.type === 'expense').slice(0, 6);
    const salCat = data.categories.find((c) => c.type === 'income');
    const shortcutItems = salCat ? [...expCats, salCat] : expCats;
    shortcutsEl.innerHTML = shortcutItems
      .map(
        (c) => `
      <button type="button" class="shortcut-chip" data-quick-cat="${c.id}">
        <span class="shortcut-icon" style="background:${c.color}22">${c.icon}</span>
        <span class="shortcut-name">${escapeHtml(c.name)}</span>
      </button>
    `
      )
      .join('');

    shortcutsEl.querySelectorAll('.shortcut-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = getCategoryById(btn.dataset.quickCat);
        openTxModal(null, cat.type, cat.id);
      });
    });

    // Recent Transactions (top 6)
    const recentEl = document.getElementById('overview-recent-list');
    const recent = summary.list.slice(0, 6);
    if (recent.length === 0) {
      recentEl.innerHTML = `<div class="empty-state"><div class="empty-state-icon">📝</div>本月尚無收支紀錄，點擊右上角「記一筆」開始記錄！</div>`;
    } else {
      recentEl.innerHTML = recent.map(renderTxRowHtml).join('');
      bindTxRowClicks(recentEl);
    }
  }

  function renderTxRowHtml(tx) {
    const cat = getCategoryById(tx.categoryId);
    const isInc = tx.type === 'income';
    const sign = isInc ? '+' : '-';
    const title = tx.note && tx.note.trim() ? tx.note : cat.name;
    return `
      <div class="tx-row" data-tx-id="${tx.id}">
        <div class="cat-avatar" style="background:${cat.color}20">${cat.icon}</div>
        <div class="tx-info">
          <div class="tx-title">${escapeHtml(title)}</div>
          <div class="tx-meta">
            <span>${escapeHtml(cat.name)}</span>
            <span>·</span>
            <span>${tx.date.slice(5)}</span>
            ${tx.member ? `<span class="member-tag">${escapeHtml(tx.member)}</span>` : ''}
          </div>
        </div>
        <div class="tx-amount tabular-nums ${isInc ? 'income-text' : 'expense-text'}">
          ${sign}${fmtMoney(tx.amount)}
        </div>
      </div>
    `;
  }

  function bindTxRowClicks(container) {
    container.querySelectorAll('.tx-row').forEach((row) => {
      row.addEventListener('click', () => {
        const tx = data.transactions.find((t) => t.id === row.dataset.txId);
        if (tx) openTxModal(tx);
      });
    });
  }

  function renderTransactionsTab() {
    // Populate category filter select
    const select = document.getElementById('filter-category');
    const prevVal = txFilterCategory;
    select.innerHTML =
      `<option value="all">所有類別</option>` +
      data.categories
        .filter((c) => txFilterType === 'all' || c.type === txFilterType)
        .map((c) => `<option value="${c.id}">${c.icon} ${escapeHtml(c.name)}</option>`)
        .join('');
    if ([...select.options].some((o) => o.value === prevVal)) {
      select.value = prevVal;
    } else {
      txFilterCategory = 'all';
      select.value = 'all';
    }

    const kw = txFilterKeyword.trim().toLowerCase();
    const list = getMonthTransactions(currentMonth).filter((tx) => {
      if (txFilterType !== 'all' && tx.type !== txFilterType) return false;
      if (txFilterCategory !== 'all' && tx.categoryId !== txFilterCategory) return false;
      if (kw) {
        const cat = getCategoryById(tx.categoryId);
        const hay = `${tx.note || ''} ${cat.name} ${tx.member || ''} ${tx.amount}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });

    const subtotal = list.reduce((acc, t) => acc + (t.type === 'income' ? t.amount : -t.amount), 0);
    document.getElementById('filter-count-text').textContent = `共 ${list.length} 筆紀錄`;
    document.getElementById('filter-subtotal-text').textContent = `淨額 ${fmtMoney(subtotal)}`;

    const hasFilters = txFilterType !== 'all' || txFilterCategory !== 'all' || kw.length > 0;
    document.getElementById('btn-reset-filters').classList.toggle('hidden', !hasFilters);
    document.getElementById('btn-clear-search').classList.toggle('hidden', kw.length === 0);

    const container = document.getElementById('transactions-grouped-list');
    if (list.length === 0) {
      container.innerHTML = `<div class="ios-card empty-state"><div class="empty-state-icon">🔍</div>找不到符合篩選條件的收支紀錄</div>`;
      return;
    }

    // Group by date
    const groups = new Map();
    for (const tx of list) {
      if (!groups.has(tx.date)) groups.set(tx.date, []);
      groups.get(tx.date).push(tx);
    }

    const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
    let html = '';
    for (const [dateStr, items] of groups.entries()) {
      const d = new Date(`${dateStr}T00:00:00`);
      const wd = weekdays[d.getDay()];
      const dayExp = items.filter((i) => i.type === 'expense').reduce((s, i) => s + i.amount, 0);
      const dayInc = items.filter((i) => i.type === 'income').reduce((s, i) => s + i.amount, 0);
      const parts = [];
      if (dayInc > 0) parts.push(`收 ${fmtMoney(dayInc)}`);
      if (dayExp > 0) parts.push(`支 ${fmtMoney(dayExp)}`);

      html += `
        <div class="day-group">
          <div class="day-group-header">
            <span>${dateStr}（週${wd}）</span>
            <span class="tabular-nums">${parts.join(' · ')}</span>
          </div>
          <div class="ios-card list-card">
            ${items.map(renderTxRowHtml).join('')}
          </div>
        </div>
      `;
    }
    container.innerHTML = html;
    bindTxRowClicks(container);
  }

  function renderBudgetsTab(summary) {
    const totalBudget = Number(data.budgets.total) || 0;
    const spent = summary.expense;
    const remaining = totalBudget - spent;
    const pct = totalBudget > 0 ? Math.round((spent / totalBudget) * 100) : 0;

    // Calculate remaining days in selected month
    const [y, m] = currentMonth.split('-').map(Number);
    const daysInMonth = new Date(y, m, 0).getDate();
    const today = new Date();
    let daysLeft = daysInMonth;
    if (today.getFullYear() === y && today.getMonth() + 1 === m) {
      daysLeft = Math.max(1, daysInMonth - today.getDate() + 1);
    }
    const dailySafe = remaining > 0 ? Math.floor(remaining / daysLeft) : 0;

    document.getElementById('budget-total-amount').textContent = fmtMoney(totalBudget);
    document.getElementById('budget-total-spent').textContent = fmtMoney(spent);
    const remEl = document.getElementById('budget-total-remaining');
    remEl.textContent = remaining < 0 ? `超支 ${fmtMoney(Math.abs(remaining))}` : fmtMoney(remaining);
    remEl.style.color = remaining < 0 ? 'var(--ios-red)' : 'var(--ios-green)';
    document.getElementById('budget-daily-allowance').textContent = fmtMoney(dailySafe);

    const fill = document.getElementById('budget-total-fill');
    fill.style.width = `${Math.min(pct, 100)}%`;
    fill.className = 'progress-fill ' + (pct > 100 ? 'over' : pct >= 80 ? 'warn' : 'safe');

    // Per-Category Budgets
    const listEl = document.getElementById('category-budget-list');
    const expCats = data.categories.filter((c) => c.type === 'expense');

    listEl.innerHTML = expCats
      .map((cat) => {
        const limit = Number(data.budgets.categories[cat.id]) || 0;
        const catSpent = summary.byCategory[cat.id] || 0;
        const catPct = limit > 0 ? Math.round((catSpent / limit) * 100) : 0;

        let badgeClass = 'unset';
        let badgeText = '未設預算';
        let fillClass = 'safe';
        let subRight = '點擊設定額度';

        if (limit > 0) {
          if (catPct > 100) {
            badgeClass = 'over';
            badgeText = `超支 ${fmtMoney(catSpent - limit)}`;
            fillClass = 'over';
            subRight = `已用 ${catPct}%`;
          } else if (catPct >= 80) {
            badgeClass = 'warn';
            badgeText = `接近上限 ${catPct}%`;
            fillClass = 'warn';
            subRight = `剩餘 ${fmtMoney(limit - catSpent)}`;
          } else {
            badgeClass = 'safe';
            badgeText = `${catPct}%`;
            fillClass = 'safe';
            subRight = `剩餘 ${fmtMoney(limit - catSpent)}`;
          }
        }

        return `
          <div class="budget-cat-row" data-budget-cat="${cat.id}">
            <div class="budget-cat-top">
              <div class="budget-cat-left">
                <div class="cat-avatar" style="width:34px;height:34px;font-size:17px;background:${cat.color}20">${cat.icon}</div>
                <strong>${escapeHtml(cat.name)}</strong>
              </div>
              <span class="status-badge ${badgeClass} tabular-nums">${badgeText}</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill ${fillClass}" style="width:${limit > 0 ? Math.min(catPct, 100) : 0}%"></div>
            </div>
            <div class="budget-cat-sub tabular-nums">
              <span>已支 ${fmtMoney(catSpent)} ${limit > 0 ? `/ 預算 ${fmtMoney(limit)}` : ''}</span>
              <span>${subRight}</span>
            </div>
          </div>
        `;
      })
      .join('');

    listEl.querySelectorAll('.budget-cat-row').forEach((row) => {
      row.addEventListener('click', () => {
        openBudgetModal(row.dataset.budgetCat);
      });
    });
  }

  function renderAnalyticsCharts(summary) {
    document.getElementById('pie-subtitle').textContent = `${fmtMonthTitle(currentMonth)} 支出結構`;
    document.getElementById('pie-total-badge').textContent = fmtMoney(summary.expense);

    const entries = Object.entries(summary.byCategory)
      .map(([catId, amount]) => ({ cat: getCategoryById(catId), amount }))
      .filter((e) => e.amount > 0)
      .sort((a, b) => b.amount - a.amount);

    const emptyEl = document.getElementById('pie-empty-state');
    const legendEl = document.getElementById('pie-legend-list');
    emptyEl.classList.toggle('hidden', entries.length > 0);

    legendEl.innerHTML = entries
      .map((e) => {
        const pct = summary.expense > 0 ? ((e.amount / summary.expense) * 100).toFixed(1) : '0.0';
        return `
          <div class="pie-legend-item">
            <div class="pie-legend-left">
              <span class="legend-dot" style="background:${e.cat.color}"></span>
              <span>${e.cat.icon} ${escapeHtml(e.cat.name)}</span>
            </div>
            <div class="tabular-nums">
              <strong>${fmtMoney(e.amount)}</strong>
              <span style="color:var(--text-secondary);margin-left:6px;">${pct}%</span>
            </div>
          </div>
        `;
      })
      .join('');

    if (typeof window.Chart === 'undefined') {
      return;
    }

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const textColor = isDark ? '#AEAEB2' : '#636366';
    const gridColor = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(60,60,67,0.08)';

    // 1. Expense Doughnut Chart
    const pieCtx = document.getElementById('expensePieChart').getContext('2d');
    if (pieChartInstance) pieChartInstance.destroy();
    pieChartInstance = new window.Chart(pieCtx, {
      type: 'doughnut',
      data: {
        labels: entries.map((e) => e.cat.name),
        datasets: [
          {
            data: entries.map((e) => e.amount),
            backgroundColor: entries.map((e) => e.cat.color),
            borderWidth: 2,
            borderColor: isDark ? '#1C1C1E' : '#FFFFFF',
            hoverOffset: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '64%',
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const val = ctx.parsed;
                const pct = summary.expense > 0 ? ((val / summary.expense) * 100).toFixed(1) : '0.0';
                return ` ${ctx.label}: ${fmtMoney(val)} (${pct}%)`;
              }
            }
          }
        }
      }
    });

    // 2. 6-Month Trend Chart
    const months = [];
    for (let i = -5; i <= 0; i++) {
      months.push(shiftMonth(currentMonth, i));
    }
    const labels = months.map((m) => `${parseInt(m.split('-')[1], 10)}月`);
    const incomes = [];
    const expenses = [];
    const balances = [];

    for (const m of months) {
      const s = computeMonthSummary(m);
      incomes.push(s.income);
      expenses.push(s.expense);
      balances.push(s.balance);
    }

    const trendCtx = document.getElementById('monthlyTrendChart').getContext('2d');
    if (trendChartInstance) trendChartInstance.destroy();

    const isBar = trendChartMode === 'bar';
    trendChartInstance = new window.Chart(trendCtx, {
      type: isBar ? 'bar' : 'line',
      data: {
        labels,
        datasets: [
          {
            label: '收入',
            data: incomes,
            borderColor: '#34C759',
            backgroundColor: isBar ? 'rgba(52, 199, 89, 0.78)' : 'rgba(52, 199, 89, 0.14)',
            tension: 0.35,
            fill: !isBar,
            borderRadius: isBar ? 6 : 0,
            pointRadius: 4
          },
          {
            label: '支出',
            data: expenses,
            borderColor: '#FF3B30',
            backgroundColor: isBar ? 'rgba(255, 59, 48, 0.78)' : 'rgba(255, 59, 48, 0.12)',
            tension: 0.35,
            fill: !isBar,
            borderRadius: isBar ? 6 : 0,
            pointRadius: 4
          },
          {
            label: '結餘',
            data: balances,
            borderColor: '#007AFF',
            backgroundColor: isBar ? 'rgba(0, 122, 255, 0.78)' : 'transparent',
            borderDash: isBar ? [] : [5, 4],
            tension: 0.35,
            borderRadius: isBar ? 6 : 0,
            pointRadius: 3
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: {
            position: 'bottom',
            labels: { color: textColor, boxWidth: 10, usePointStyle: true, padding: 14 }
          },
          tooltip: {
            callbacks: {
              label: (ctx) => ` ${ctx.dataset.label}: ${fmtMoney(ctx.parsed.y)}`
            }
          }
        },
        scales: {
          x: {
            ticks: { color: textColor },
            grid: { display: false }
          },
          y: {
            ticks: {
              color: textColor,
              callback: (v) => (Math.abs(v) >= 1000 ? `${Math.round(v / 1000)}k` : v)
            },
            grid: { color: gridColor }
          }
        }
      }
    });
  }

  function renderSettingsCategories() {
    const listEl = document.getElementById('settings-category-list');
    const cats = data.categories.filter((c) => c.type === settingsCatTab);
    listEl.innerHTML = cats
      .map((c) => {
        const limit = Number(data.budgets.categories[c.id]) || 0;
        const sub = c.type === 'expense' ? (limit > 0 ? `預算 ${fmtMoney(limit)}` : '未設預算') : '收入類別';
        return `
          <div class="cat-manage-row" data-edit-cat="${c.id}">
            <div style="display:flex;align-items:center;gap:10px;">
              <div class="cat-avatar" style="width:34px;height:34px;font-size:17px;background:${c.color}22">${c.icon}</div>
              <div>
                <div class="row-title" style="font-size:14px;">${escapeHtml(c.name)}</div>
                <div class="row-sub">${sub}</div>
              </div>
            </div>
            <span class="chevron">›</span>
          </div>
        `;
      })
      .join('');

    listEl.querySelectorAll('.cat-manage-row').forEach((row) => {
      row.addEventListener('click', () => {
        const cat = data.categories.find((c) => c.id === row.dataset.editCat);
        if (cat) openCatModal(cat);
      });
    });
  }

  // ===== MODALS =====
  function openTxModal(tx = null, defaultType = 'expense', defaultCatId = '') {
    const modal = document.getElementById('modal-tx');
    const isEdit = Boolean(tx);

    document.getElementById('modal-tx-title').textContent = isEdit ? '編輯收支' : '新增收支';
    document.getElementById('tx-id').value = isEdit ? tx.id : '';
    document.getElementById('tx-amount').value = isEdit ? tx.amount : '';
    document.getElementById('tx-date').value = isEdit
      ? tx.date
      : currentMonth === getTodayMonth()
        ? getTodayDate()
        : `${currentMonth}-01`;
    document.getElementById('tx-member').value = isEdit ? tx.member || '家庭共用' : '家庭共用';
    document.getElementById('tx-note').value = isEdit ? tx.note || '' : '';
    document.getElementById('btn-delete-tx').classList.toggle('hidden', !isEdit);

    modalTxType = isEdit ? tx.type : defaultType;
    const availCats = data.categories.filter((c) => c.type === modalTxType);
    modalTxCatId = isEdit ? tx.categoryId : defaultCatId || (availCats[0] ? availCats[0].id : '');

    syncTxTypeSegment();
    renderTxCategoryGrid();
    modal.classList.remove('hidden');
  }

  function syncTxTypeSegment() {
    document.querySelectorAll('[data-tx-type]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.txType === modalTxType);
    });
  }

  function renderTxCategoryGrid() {
    const grid = document.getElementById('tx-category-grid');
    const cats = data.categories.filter((c) => c.type === modalTxType);
    if (!cats.some((c) => c.id === modalTxCatId) && cats[0]) {
      modalTxCatId = cats[0].id;
    }
    grid.innerHTML = cats
      .map(
        (c) => `
      <button type="button" class="cat-option ${c.id === modalTxCatId ? 'selected' : ''}" data-pick-cat="${c.id}">
        <span class="cat-option-icon">${c.icon}</span>
        <span class="cat-option-name">${escapeHtml(c.name)}</span>
      </button>
    `
      )
      .join('');
    grid.querySelectorAll('.cat-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        modalTxCatId = btn.dataset.pickCat;
        renderTxCategoryGrid();
      });
    });
  }

  function saveTxFromModal() {
    const amount = Number(document.getElementById('tx-amount').value);
    const date = document.getElementById('tx-date').value;
    const member = document.getElementById('tx-member').value;
    const note = document.getElementById('tx-note').value.trim();
    const id = document.getElementById('tx-id').value;

    if (!amount || amount <= 0) {
      showToast('請輸入大於 0 的金額');
      return;
    }
    if (!date) {
      showToast('請選擇日期');
      return;
    }

    if (id) {
      const idx = data.transactions.findIndex((t) => t.id === id);
      if (idx !== -1) {
        data.transactions[idx] = { id, type: modalTxType, categoryId: modalTxCatId, amount, date, member, note };
      }
      showToast('已更新收支紀錄');
    } else {
      data.transactions.push({
        id: `tx_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        type: modalTxType,
        categoryId: modalTxCatId,
        amount,
        date,
        member,
        note
      });
      currentMonth = date.slice(0, 7);
      showToast('已新增收支紀錄');
    }

    saveData();
    document.getElementById('modal-tx').classList.add('hidden');
    renderAll();
  }

  function openCatModal(cat = null) {
    const isEdit = Boolean(cat);
    document.getElementById('modal-cat-title').textContent = isEdit ? '編輯類別' : '新增類別';
    document.getElementById('cat-id').value = isEdit ? cat.id : '';
    document.getElementById('cat-name').value = isEdit ? cat.name : '';
    modalCatType = isEdit ? cat.type : settingsCatTab;
    modalCatIcon = isEdit ? cat.icon : EMOJI_CHOICES[0];
    modalCatColor = isEdit ? cat.color : COLOR_CHOICES[0];

    document.getElementById('cat-budget').value = isEdit ? Number(data.budgets.categories[cat.id]) || 0 : 0;
    document.getElementById('cat-budget-field').classList.toggle('hidden', modalCatType !== 'expense');
    document.getElementById('btn-delete-cat').classList.toggle('hidden', !isEdit);

    document.querySelectorAll('[data-cat-type]').forEach((b) => {
      b.classList.toggle('active', b.dataset.catType === modalCatType);
      b.disabled = isEdit;
    });

    renderCatPickers();
    document.getElementById('modal-category').classList.remove('hidden');
  }

  function renderCatPickers() {
    const iconGrid = document.getElementById('cat-icon-picker');
    iconGrid.innerHTML = EMOJI_CHOICES.map(
      (e) => `<button type="button" class="emoji-pick ${e === modalCatIcon ? 'selected' : ''}" data-emoji="${e}">${e}</button>`
    ).join('');
    iconGrid.querySelectorAll('.emoji-pick').forEach((b) => {
      b.addEventListener('click', () => {
        modalCatIcon = b.dataset.emoji;
        renderCatPickers();
      });
    });

    const colorGrid = document.getElementById('cat-color-picker');
    colorGrid.innerHTML = COLOR_CHOICES.map(
      (c) =>
        `<button type="button" class="color-swatch ${c === modalCatColor ? 'selected' : ''}" data-color="${c}" style="background:${c}" aria-label="${c}"></button>`
    ).join('');
    colorGrid.querySelectorAll('.color-swatch').forEach((b) => {
      b.addEventListener('click', () => {
        modalCatColor = b.dataset.color;
        renderCatPickers();
      });
    });
  }

  function saveCatFromModal() {
    const id = document.getElementById('cat-id').value;
    const name = document.getElementById('cat-name').value.trim();
    const budgetAmt = Math.max(0, Number(document.getElementById('cat-budget').value) || 0);

    if (!name) {
      showToast('請輸入類別名稱');
      return;
    }

    if (id) {
      const cat = data.categories.find((c) => c.id === id);
      if (cat) {
        cat.name = name;
        cat.icon = modalCatIcon;
        cat.color = modalCatColor;
        if (cat.type === 'expense') {
          data.budgets.categories[id] = budgetAmt;
        }
      }
      showToast('已更新類別');
    } else {
      const newId = `cat_${Date.now()}`;
      data.categories.push({ id: newId, name, type: modalCatType, icon: modalCatIcon, color: modalCatColor });
      if (modalCatType === 'expense' && budgetAmt > 0) {
        data.budgets.categories[newId] = budgetAmt;
      }
      showToast(`已新增「${name}」類別`);
    }

    saveData();
    document.getElementById('modal-category').classList.add('hidden');
    renderAll();
  }

  function openBudgetModal(targetKey) {
    document.getElementById('budget-target-key').value = targetKey;
    if (targetKey === '__total__') {
      document.getElementById('modal-budget-title').textContent = '設定每月總預算';
      document.getElementById('budget-modal-desc').textContent = '設定全家庭每月的總支出上限。';
      document.getElementById('budget-input-amount').value = Number(data.budgets.total) || 0;
    } else {
      const cat = getCategoryById(targetKey);
      document.getElementById('modal-budget-title').textContent = `設定「${cat.name}」預算`;
      document.getElementById('budget-modal-desc').textContent = `輸入 0 表示不限制「${cat.name}」類別的每月支出上限。`;
      document.getElementById('budget-input-amount').value = Number(data.budgets.categories[targetKey]) || 0;
    }
    document.getElementById('modal-budget').classList.remove('hidden');
  }

  function saveBudgetFromModal() {
    const key = document.getElementById('budget-target-key').value;
    const amt = Math.max(0, Number(document.getElementById('budget-input-amount').value) || 0);
    if (key === '__total__') {
      data.budgets.total = amt;
    } else {
      data.budgets.categories[key] = amt;
    }
    saveData();
    document.getElementById('modal-budget').classList.add('hidden');
    renderAll();
    showToast('預算設定已更新');
  }

  // ===== EXPORT / IMPORT =====
  function downloadBlob(content, filename, mimeType) {
    if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.nativeExport) {
      window.webkit.messageHandlers.nativeExport.postMessage({
        filename,
        content,
        mimeType
      });
      return;
    }
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportCSV(scope) {
    const list =
      scope === 'month'
        ? getMonthTransactions(currentMonth)
        : [...data.transactions].sort((a, b) => b.date.localeCompare(a.date));

    if (list.length === 0) {
      showToast('目前沒有可匯出的紀錄');
      return;
    }

    const header = ['日期', '類型', '類別', '金額(NT$)', '家庭成員', '品項備註'];
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = list.map((t) => {
      const cat = getCategoryById(t.categoryId);
      return [t.date, t.type === 'income' ? '收入' : '支出', cat.name, t.amount, t.member || '', t.note || '']
        .map(esc)
        .join(',');
    });

    const csv = '\uFEFF' + [header.map(esc).join(','), ...rows].join('\r\n');
    const suffix = scope === 'month' ? currentMonth : 'all';
    downloadBlob(csv, `家庭記帳_${suffix}.csv`, 'text/csv;charset=utf-8');
    showToast(`已匯出 ${list.length} 筆 CSV 紀錄`);
  }

  function exportJSON() {
    const payload = {
      exportedAt: new Date().toISOString(),
      app: 'HomeLedger-iOS',
      ...data
    };
    downloadBlob(JSON.stringify(payload, null, 2), `家庭記帳備份_${getTodayDate()}.json`, 'application/json');
    showToast('已下載 JSON 完整備份');
  }

  function importJSONFile(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || !Array.isArray(parsed.transactions) || !Array.isArray(parsed.categories)) {
          throw new Error('無效的備份格式');
        }
        data = {
          version: parsed.version || 1,
          categories: parsed.categories,
          budgets: parsed.budgets || { total: 50000, categories: {} },
          transactions: parsed.transactions
        };
        saveData();
        renderAll();
        showToast(`還原成功！共載入 ${data.transactions.length} 筆紀錄`);
      } catch (err) {
        showToast('JSON 格式錯誤，無法還原');
      }
    };
    reader.readAsText(file, 'utf-8');
  }

  // ===== THEME & NAVIGATION =====
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(saved || (prefersDark ? 'dark' : 'light'));
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    document.getElementById('theme-icon').textContent = theme === 'dark' ? '☀️' : '🌙';
    localStorage.setItem(THEME_KEY, theme);
  }

  const TAB_TITLES = {
    overview: '總覽',
    transactions: '收支明細',
    budgets: '預算管理',
    analytics: '圖表分析',
    settings: '設定與資料'
  };

  function switchTab(tab) {
    currentTab = tab;
    document.getElementById('page-title').textContent = TAB_TITLES[tab] || '總覽';
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === `tab-${tab}`));
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (tab === 'analytics') {
      renderAnalyticsCharts(computeMonthSummary(currentMonth));
    }
  }

  // ===== EVENT BINDINGS =====
  function bindEvents() {
    // Tabs
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    document.getElementById('btn-see-all-tx').addEventListener('click', () => switchTab('transactions'));
    document.getElementById('overspend-banner').addEventListener('click', () => switchTab('budgets'));

    // Theme
    document.getElementById('btn-theme-toggle').addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      if (currentTab === 'analytics') renderAnalyticsCharts(computeMonthSummary(currentMonth));
    });

    // Month Nav
    document.getElementById('btn-prev-month').addEventListener('click', () => {
      currentMonth = shiftMonth(currentMonth, -1);
      renderAll();
    });
    document.getElementById('btn-next-month').addEventListener('click', () => {
      currentMonth = shiftMonth(currentMonth, 1);
      renderAll();
    });
    document.getElementById('btn-today-month').addEventListener('click', () => {
      currentMonth = getTodayMonth();
      renderAll();
    });
    document.getElementById('month-input').addEventListener('change', (e) => {
      if (e.target.value) {
        currentMonth = e.target.value;
        renderAll();
      }
    });

    // Quick Add
    document.getElementById('btn-quick-add').addEventListener('click', () => openTxModal());

    // Filters
    document.getElementById('filter-keyword').addEventListener('input', (e) => {
      txFilterKeyword = e.target.value;
      renderTransactionsTab();
    });
    document.getElementById('btn-clear-search').addEventListener('click', () => {
      txFilterKeyword = '';
      document.getElementById('filter-keyword').value = '';
      renderTransactionsTab();
    });
    document.querySelectorAll('#tab-transactions [data-type]').forEach((btn) => {
      btn.addEventListener('click', () => {
        txFilterType = btn.dataset.type;
        document.querySelectorAll('#tab-transactions [data-type]').forEach((b) => b.classList.toggle('active', b === btn));
        renderTransactionsTab();
      });
    });
    document.getElementById('filter-category').addEventListener('change', (e) => {
      txFilterCategory = e.target.value;
      renderTransactionsTab();
    });
    document.getElementById('btn-reset-filters').addEventListener('click', () => {
      txFilterType = 'all';
      txFilterCategory = 'all';
      txFilterKeyword = '';
      document.getElementById('filter-keyword').value = '';
      document.querySelectorAll('#tab-transactions [data-type]').forEach((b) => b.classList.toggle('active', b.dataset.type === 'all'));
      renderTransactionsTab();
    });

    // Trend Chart Mode
    document.querySelectorAll('[data-chart-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        trendChartMode = btn.dataset.chartMode;
        document.querySelectorAll('[data-chart-mode]').forEach((b) => b.classList.toggle('active', b === btn));
        renderAnalyticsCharts(computeMonthSummary(currentMonth));
      });
    });

    // Tx Modal
    document.getElementById('btn-close-tx').addEventListener('click', () => document.getElementById('modal-tx').classList.add('hidden'));
    document.getElementById('btn-save-tx').addEventListener('click', saveTxFromModal);
    document.querySelectorAll('[data-tx-type]').forEach((btn) => {
      btn.addEventListener('click', () => {
        modalTxType = btn.dataset.txType;
        syncTxTypeSegment();
        renderTxCategoryGrid();
      });
    });
    document.querySelectorAll('[data-add-amount]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const input = document.getElementById('tx-amount');
        input.value = (Number(input.value) || 0) + Number(btn.dataset.addAmount);
      });
    });
    document.getElementById('btn-delete-tx').addEventListener('click', () => {
      const id = document.getElementById('tx-id').value;
      if (id && confirm('確定要刪除此筆收支紀錄嗎？')) {
        data.transactions = data.transactions.filter((t) => t.id !== id);
        saveData();
        document.getElementById('modal-tx').classList.add('hidden');
        renderAll();
        showToast('已刪除收支紀錄');
      }
    });

    // Category Modal
    document.getElementById('btn-open-add-category').addEventListener('click', () => openCatModal());
    document.getElementById('btn-close-cat').addEventListener('click', () => document.getElementById('modal-category').classList.add('hidden'));
    document.getElementById('btn-save-cat').addEventListener('click', saveCatFromModal);
    document.querySelectorAll('[data-cat-type]').forEach((btn) => {
      btn.addEventListener('click', () => {
        modalCatType = btn.dataset.catType;
        document.querySelectorAll('[data-cat-type]').forEach((b) => b.classList.toggle('active', b === btn));
        document.getElementById('cat-budget-field').classList.toggle('hidden', modalCatType !== 'expense');
      });
    });
    document.getElementById('btn-delete-cat').addEventListener('click', () => {
      const id = document.getElementById('cat-id').value;
      const sameType = data.categories.filter((c) => c.type === modalCatType);
      if (sameType.length <= 1) {
        showToast('至少須保留一個類別');
        return;
      }
      if (confirm('確定要刪除此類別嗎？既有紀錄將歸類至其他類別。')) {
        const fallback = sameType.find((c) => c.id !== id);
        data.transactions.forEach((t) => {
          if (t.categoryId === id) t.categoryId = fallback.id;
        });
        delete data.budgets.categories[id];
        data.categories = data.categories.filter((c) => c.id !== id);
        saveData();
        document.getElementById('modal-category').classList.add('hidden');
        renderAll();
        showToast('已刪除類別');
      }
    });

    // Settings category tab
    document.querySelectorAll('[data-cat-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        settingsCatTab = btn.dataset.catTab;
        document.querySelectorAll('[data-cat-tab]').forEach((b) => b.classList.toggle('active', b === btn));
        renderSettingsCategories();
      });
    });

    // Budget Modal
    document.getElementById('btn-edit-total-budget').addEventListener('click', () => openBudgetModal('__total__'));
    document.getElementById('btn-close-budget').addEventListener('click', () => document.getElementById('modal-budget').classList.add('hidden'));
    document.getElementById('btn-save-budget').addEventListener('click', saveBudgetFromModal);

    // Export & Import
    document.getElementById('btn-export-csv-month').addEventListener('click', () => exportCSV('month'));
    document.getElementById('btn-export-csv-all').addEventListener('click', () => exportCSV('all'));
    document.getElementById('btn-export-json').addEventListener('click', exportJSON);
    document.getElementById('input-import-json').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) importJSONFile(file);
      e.target.value = '';
    });

    // Demo & Clear
    document.getElementById('btn-load-demo').addEventListener('click', () => {
      if (confirm('要重新載入近 6 個月的家庭範例資料嗎？這將覆蓋目前資料。')) {
        data = createDemoData();
        currentMonth = getTodayMonth();
        saveData();
        renderAll();
        showToast('已載入家庭範例資料');
      }
    });
    document.getElementById('btn-clear-all').addEventListener('click', () => {
      if (confirm('確定要清空所有交易紀錄嗎？此操作無法復原（建議先匯出 JSON 備份）。')) {
        data.transactions = [];
        saveData();
        renderAll();
        showToast('已清空所有交易紀錄');
      }
    });

    // Close modals by clicking backdrop
    document.querySelectorAll('.ios-sheet-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.classList.add('hidden');
      });
    });
  }

  // Register Service Worker for iOS PWA offline caching
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // Boot
  window.addEventListener('DOMContentLoaded', () => {
    initTheme();
    bindEvents();
    renderAll();
  });
})();
