// Application Design and Development for iOS — EST Portal Application Logic
(function() {
  let currentTab = 'blueprint';
  let activeMockId = 'mock1';
  let activeGuidedIdx = 0;
  let notesUnitFilter = 'all';
  let progUnitFilter = 'all';
  let qFilterType = 'all';
  let qFilterUnit = 'all';
  let qSearchTerm = '';
  let mockTimerInterval = null;
  let mockSecondsLeft = 3 * 3600;
  let isTimerRunning = false;

  // Persistent Progress State (localStorage)
  const STORAGE_KEY_MOCK = 'ios_est_mock_done_v1';
  const STORAGE_KEY_GUIDED = 'ios_est_guided_done_v1';

  function loadJsonStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJsonStorage(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
  }

  let mockProgress = loadJsonStorage(STORAGE_KEY_MOCK, {});
  let guidedProgress = loadJsonStorage(STORAGE_KEY_GUIDED, {});
  let guidedAnswers = {};

  // Non-blocking Toast Notification
  function showToast(msg) {
    let toast = document.getElementById('ios-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'ios-toast';
      toast.className = 'fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold shadow-lg transition-opacity duration-300 opacity-0 pointer-events-none';
      document.body.appendChild(toast);
    }
    toast.innerText = msg;
    toast.classList.remove('opacity-0');
    toast.classList.add('opacity-100');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.classList.remove('opacity-100');
      toast.classList.add('opacity-0');
    }, 2200);
  }

  // Single-pass Swift Syntax Highlighter (safe against HTML escaping issues)
  window.highlightSwift = function(code) {
    if (!code) return '';
    const tokenRegex = /(\/\/[^\n]*|"(?:\\.|[^"\\])*"|@[A-Za-z_]\w*|\b(?:import|class|struct|var|let|func|override|super|self|if|else|return|weak|true|false|some|in|for|switch|case|default)\b|\b(?:UIKit|SwiftUI|UIViewController|UIView|UILabel|UIButton|UITextField|UITextView|UIImageView|UIImage|UISwitch|UISlider|UISegmentedControl|UITableView|UITableViewCell|UITableViewDataSource|UICollectionView|UIGestureRecognizer|UITapGestureRecognizer|UISwipeGestureRecognizer|UIPinchGestureRecognizer|UIPanGestureRecognizer|UILongPressGestureRecognizer|NSLayoutConstraint|IndexPath|Int|String|Bool|Float|View|Text|UIFont)\b|\b\d+(?:\.\d+)?\b)/g;
    let out = '';
    let lastIdx = 0;
    let match;
    while ((match = tokenRegex.exec(code)) !== null) {
      if (match.index > lastIdx) {
        out += escapeHtml(code.slice(lastIdx, match.index));
      }
      const tok = match[0];
      let cls = '';
      if (tok.startsWith('//')) cls = 'sw-cmt';
      else if (tok.startsWith('"')) cls = 'sw-str';
      else if (tok.startsWith('@')) cls = 'sw-attr';
      else if (/^(import|class|struct|var|let|func|override|super|self|if|else|return|weak|true|false|some|in|for|switch|case|default)$/.test(tok)) cls = 'sw-kw';
      else if (/^\d/.test(tok)) cls = 'sw-num';
      else cls = 'sw-type';
      out += `<span class="${cls}">${escapeHtml(tok)}</span>`;
      lastIdx = tokenRegex.lastIndex;
    }
    if (lastIdx < code.length) {
      out += escapeHtml(code.slice(lastIdx));
    }
    return out;
  };

  function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // Safe Markdown + SVG + Swift Code Parser
  function parseMarkdown(md) {
    if (!md) return '';
    let text = md.trim();
    const codeTokens = [];
    const svgTokens = [];

    // 1. Extract code blocks safely first
    text = text.replace(/```([a-zA-Z]*)\r?\n([\s\S]*?)```/g, function(_, lang, body) {
      const idx = codeTokens.length;
      const isDiagram = !lang || lang === 'text' || lang === 'ascii';
      const rendered = isDiagram
        ? `<pre class="diagram-block"><code>${escapeHtml(body.trimEnd())}</code></pre>`
        : `<div class="relative group"><pre class="swift-code-block"><code>${window.highlightSwift(body.trimEnd())}</code></pre><button onclick="copyPreCode(this)" class="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-semibold border border-slate-600 opacity-90 transition">Copy</button></div>`;
      codeTokens.push(rendered);
      return `@@CODETOKEN_${idx}@@`;
    });

    // 2. Extract [[svg:id]] markers
    text = text.replace(/\[\[svg:([a-zA-Z0-9_-]+)\]\]/g, function(_, id) {
      const idx = svgTokens.length;
      const svg = (window.IOS_NOTES.diagrams && window.IOS_NOTES.diagrams[id]) || '';
      svgTokens.push(`<div class="svg-diagram-box">${svg}</div>`);
      return `@@SVGTOKEN_${idx}@@`;
    });

    // 3. Tables
    text = text.replace(/((?:\|[^\n]+\|(?:\r?\n|$))+)/g, function(match) {
      const rows = match.trim().split(/\r?\n/);
      if (rows.length < 2) return match;
      let tableHtml = '<div class="ios-table-wrapper"><table class="ios-table">';
      let headerDone = false;
      rows.forEach((row) => {
        if (/^\|\s*[-:|\s]+\|$/.test(row.trim())) {
          headerDone = true;
          return;
        }
        const cols = row.split('|').slice(1, -1);
        if (cols.length === 0) return;
        const tag = !headerDone ? 'th' : 'td';
        tableHtml += '<tr>';
        cols.forEach(col => {
          tableHtml += `<${tag}>${formatInline(col.trim())}</${tag}>`;
        });
        tableHtml += '</tr>';
        if (!headerDone) headerDone = true;
      });
      tableHtml += '</table></div>';
      return tableHtml;
    });

    // 4. Horizontal Rules
    text = text.replace(/^---$/gim, '<hr class="my-4 border-slate-200">');

    // 5. Blockquotes
    text = text.replace(/^> (.*$)/gim, '<div class="my-3 p-3.5 rounded-xl bg-sky-50 border-l-4 border-sky-500 text-xs sm:text-sm text-sky-950">$1</div>');

    // 6. Headings
    text = text.replace(/^### (.*$)/gim, '<h3 class="text-base sm:text-lg font-extrabold text-slate-900 mt-4 mb-2">$1</h3>');
    text = text.replace(/^#### (.*$)/gim, '<h4 class="text-sm sm:text-base font-bold text-slate-800 mt-3 mb-1.5">$1</h4>');

    // 7. Lists (wrap consecutive ul/ol items cleanly so <ol> numbering always starts at 1)
    text = text.replace(/(?:^\- .*$(?:\r?\n)?)+/gm, function(block) {
      const items = block.trim().split(/\r?\n/).map(line =>
        `<li class="text-slate-700">${line.replace(/^\- /, '')}</li>`
      ).join('');
      return `<ul class="list-disc ml-5 space-y-1 my-2">${items}</ul>`;
    });
    text = text.replace(/(?:^\d+\. .*$(?:\r?\n)?)+/gm, function(block) {
      const items = block.trim().split(/\r?\n/).map(line =>
        `<li class="text-slate-700">${line.replace(/^\d+\. /, '')}</li>`
      ).join('');
      return `<ol class="list-decimal ml-5 space-y-1 my-2">${items}</ol>`;
    });

    // 8. Inline formatting
    text = formatInline(text);

    // 9. Paragraph spacing
    text = text.replace(/\n\s*\n/g, '<div class="my-2.5"></div>');

    // 10. Restore tokens
    text = text.replace(/@@CODETOKEN_(\d+)@@/g, (_, idx) => codeTokens[Number(idx)] || '');
    text = text.replace(/@@SVGTOKEN_(\d+)@@/g, (_, idx) => svgTokens[Number(idx)] || '');

    return text;
  }

  function formatInline(str) {
    let s = str;
    s = s.replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-slate-100 text-sky-800 font-mono text-xs border border-slate-200">$1</code>');
    s = s.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-slate-900">$1</strong>');
    s = s.replace(/\*(.*?)\*/g, '<em class="italic">$1</em>');
    return s;
  }

  window.copyPreCode = function(btn) {
    const codeEl = btn.parentElement.querySelector('code');
    if (!codeEl) return;
    navigator.clipboard.writeText(codeEl.innerText).then(() => {
      showToast('Swift code copied to clipboard!');
    });
  };

  // Tab Navigation
  const tabButtons = document.querySelectorAll('[data-tab-target]');
  const tabPanes = document.querySelectorAll('[data-tab-pane]');

  window.switchTab = function(targetTab) {
    currentTab = targetTab;
    tabButtons.forEach(btn => {
      if (btn.getAttribute('data-tab-target') === targetTab) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
    tabPanes.forEach(pane => {
      if (pane.getAttribute('data-tab-pane') === targetTab) {
        pane.classList.remove('hidden');
      } else {
        pane.classList.add('hidden');
      }
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => window.switchTab(btn.getAttribute('data-tab-target')));
  });

  // Update Header Global Progress Pill
  function updateHeaderProgress() {
    const pill = document.getElementById('global-progress-text');
    if (!pill) return;
    const mock1 = window.IOS_MOCKS[0];
    const doneMap = mockProgress[mock1.id] || {};
    const doneCount = Object.values(doneMap).filter(Boolean).length;
    pill.innerText = `${doneCount} / ${mock1.totalQuestions} Mock Qs`;
  }

  // 1. RENDER BLUEPRINT & LAST-MINUTE REVISION
  function renderBlueprint() {
    const bp = window.IOS_NOTES.blueprint;
    const container = document.getElementById('blueprint-content');
    if (!container) return;

    container.innerHTML = `
      <!-- Hero Banner -->
      <div class="bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 text-white rounded-2xl p-6 sm:p-8 mb-8 shadow-lg">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div>
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 text-sky-200 text-xs font-bold uppercase tracking-wider mb-2.5 border border-sky-400/30">
              Chandigarh University • ${bp.courseCode}
            </div>
            <h1 class="text-2xl sm:text-3xl font-extrabold tracking-tight">${bp.title}</h1>
            <p class="text-blue-100 text-sm sm:text-base mt-2 max-w-2xl">
              Master Units 1, 2 &amp; 3 with interactive UIKit simulations, topic-by-topic guided study, full Swift programs, 2M/5M/10M model Q&amp;A, and 60-mark mock papers.
            </p>
          </div>
          <div class="flex flex-wrap gap-2.5">
            <button onclick="switchTab('guided')" class="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-xs sm:text-sm transition shadow">
              Start Guided Study →
            </button>
            <button onclick="switchTab('simulator')" class="px-4 py-2.5 rounded-xl bg-white text-slate-900 hover:bg-sky-50 font-bold text-xs sm:text-sm transition shadow">
              Open iPhone Simulator
            </button>
            <button onclick="switchTab('mocks')" class="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm transition shadow">
              60-Mark Mock Paper
            </button>
          </div>
        </div>
      </div>

      <!-- Syllabus Breakdown Cards -->
      <h2 class="text-lg font-extrabold text-slate-900 mb-3">1. Complete Syllabus Breakdown &amp; Exam Priority</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        ${bp.syllabusBreakdown.map(u => `
          <div class="study-card rounded-2xl p-5 shadow-sm flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-2.5">
                <span class="px-2.5 py-1 rounded-lg text-xs font-extrabold bg-slate-900 text-white">${u.unit}</span>
                <span class="px-2.5 py-0.5 rounded-full text-xs font-bold ${u.badgeClass}">${u.priority} Priority</span>
              </div>
              <h3 class="font-extrabold text-slate-900 text-base mb-1.5">${u.title}</h3>
              <p class="text-xs text-slate-600 leading-relaxed">${u.topics}</p>
            </div>
            <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-semibold">
              <span>Mapped: ${u.co}</span>
              <button onclick="switchTab('notes'); filterNotesUnit('${u.unit.replace('Unit ', '')}')" class="text-blue-600 hover:underline font-bold">Open Notes →</button>
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Dual Exam Patterns + Time Strategy -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        ${bp.examPatterns.map(pat => `
          <div class="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm">
            <h3 class="font-extrabold text-slate-900 text-base mb-3">${pat.name}</h3>
            <div class="ios-table-wrapper m-0">
              <table class="ios-table text-xs">
                <tr><th>Section</th><th>Marks</th><th>Expected Focus</th></tr>
                ${pat.sections.map(s => `
                  <tr>
                    <td class="font-bold">${s.part}</td>
                    <td class="font-mono font-bold text-blue-700 whitespace-nowrap">${s.breakdown}</td>
                    <td>${s.focus}</td>
                  </tr>
                `).join('')}
              </table>
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Recommended Study Order -->
      <div class="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-8">
        <h2 class="text-lg font-extrabold text-slate-900 mb-1">2. Recommended High-Yield Study Order</h2>
        <p class="text-xs text-slate-500 mb-4">Your syllabus includes practical Swift code—practice writing Button, Switch, Slider, TextField, and UITableView programs without notes.</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          ${bp.studyOrder.map(item => `
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div class="flex items-center justify-between mb-1.5">
                <span class="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-extrabold flex items-center justify-center">${item.rank}</span>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${item.tag === 'Must Prepare' ? 'badge-10m' : 'badge-2m'}">${item.tag}</span>
              </div>
              <h4 class="font-bold text-slate-900 text-sm">${item.topic}</h4>
              <p class="text-xs text-slate-600 mt-1">${formatInline(item.detail)}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Answer Strategy -->
      <div class="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-8">
        <h2 class="text-lg font-extrabold text-slate-900 mb-4">3. EST Answer Presentation Strategy (2M / 5M / 10M)</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
          ${bp.strategy.map(st => `
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <h3 class="font-bold text-slate-900 text-sm mb-1">${st.section}</h3>
              <p class="text-xs font-bold text-blue-600 mb-2">${st.targetTime}</p>
              <ul class="space-y-1.5 text-xs text-slate-600">
                ${st.guidelines.map(g => `<li class="flex items-start gap-1.5"><span class="text-blue-600 font-bold">•</span><span>${formatInline(g)}</span></li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Core Syntax + Xcode Shortcuts -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div class="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div class="flex items-center justify-between mb-3">
            <div>
              <h2 class="text-lg font-extrabold text-slate-900">4. Must-Memorize Swift Syntax</h2>
              <p class="text-xs text-slate-500">Essential snippets from Part 6 Revision Sheet</p>
            </div>
            <button onclick="copyCoreSyntax()" class="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700">Copy All</button>
          </div>
          <pre id="core-syntax-pre" class="swift-code-block text-xs"><code>${window.highlightSwift(bp.coreSyntax)}</code></pre>
        </div>

        <div class="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <h2 class="text-lg font-extrabold text-slate-900 mb-1">5. Important Xcode Keyboard Shortcuts</h2>
          <p class="text-xs text-slate-500 mb-3">High-frequency 2-mark &amp; practical shortcuts</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            ${bp.shortcuts.map(sc => `
              <div class="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <span class="font-semibold text-slate-700">${sc.action}</span>
                <span class="kbd-cap">${sc.keys}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Last-Minute Revision Flash Sheet -->
      <div class="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <h2 class="text-lg font-extrabold text-slate-900 mb-1">6. Last-Minute Exam Hall Revision Sheet (26 Quick Terms)</h2>
        <p class="text-xs text-slate-500 mb-4">Memorize these core terms and keywords before entering the exam hall.</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          ${bp.revisionTable.map((row, idx) => `
            <div class="memory-pill p-3 rounded-xl bg-slate-50/70 text-xs flex items-start gap-2.5">
              <span class="flex-shrink-0 w-5 h-5 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-[10px] mt-0.5">${idx + 1}</span>
              <div>
                <div class="font-extrabold text-slate-900">${row.term}</div>
                <div class="text-slate-600 mt-0.5">${formatInline(row.remember)}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  window.copyCoreSyntax = function() {
    navigator.clipboard.writeText(window.IOS_NOTES.blueprint.coreSyntax).then(() => {
      showToast('Core Swift syntax copied!');
    });
  };

  // 2. RENDER GUIDED TOPIC-BY-TOPIC STUDY MODE
  function renderGuided() {
    const container = document.getElementById('guided-content');
    if (!container || !window.IOS_GUIDED) return;

    const modules = window.IOS_GUIDED;
    const mod = modules[activeGuidedIdx] || modules[0];
    const masteredCount = modules.filter(m => guidedProgress[m.id]).length;
    const pct = Math.round((masteredCount / modules.length) * 100);
    const isDone = !!guidedProgress[mod.id];

    container.innerHTML = `
      <div class="bg-gradient-to-r from-emerald-700 via-teal-700 to-slate-900 text-white rounded-2xl p-6 sm:p-7 mb-6 shadow-lg">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-emerald-100 text-xs font-bold uppercase tracking-wider mb-2 border border-white/20">
              Topic-by-Topic Interactive Tutor
            </div>
            <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight">Study One Topic at a Time (Units 1 → 3)</h2>
            <p class="text-emerald-100 text-sm mt-1">Simple intuitive explanation → Exam-ready answer → Swift code → Check-your-understanding quiz.</p>
          </div>
          <div class="bg-slate-950/50 border border-white/20 rounded-xl p-3.5 min-w-[210px]">
            <div class="flex items-center justify-between text-xs font-bold mb-1.5">
              <span>Syllabus Mastery</span>
              <span>${masteredCount} / ${modules.length} (${pct}%)</span>
            </div>
            <div class="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
              <div class="h-full bg-emerald-400 transition-all duration-300" style="width: ${pct}%"></div>
            </div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <!-- Left Sidebar Stepper -->
        <div class="lg:col-span-4 space-y-2">
          ${modules.map((m, idx) => {
            const active = idx === activeGuidedIdx;
            const done = !!guidedProgress[m.id];
            return `
              <button onclick="selectGuidedModule(${idx})" class="w-full text-left p-3.5 rounded-xl border transition flex items-start gap-3 ${active ? 'bg-blue-50 border-blue-500 shadow-sm' : 'bg-white border-slate-200 hover:bg-slate-50'}">
                <span class="flex-shrink-0 w-6 h-6 rounded-full text-xs font-extrabold flex items-center justify-center mt-0.5 ${done ? 'bg-emerald-600 text-white' : (active ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-700')}">
                  ${done ? '✓' : idx + 1}
                </span>
                <div>
                  <div class="text-[10px] font-bold uppercase tracking-wider ${active ? 'text-blue-700' : 'text-slate-400'}">Unit ${m.unit}</div>
                  <div class="text-xs sm:text-sm font-bold text-slate-900 leading-snug">${m.title}</div>
                </div>
              </button>
            `;
          }).join('')}
        </div>

        <!-- Right Study Content Pane -->
        <div class="lg:col-span-8 space-y-5">
          <div class="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div class="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-100">
              <div>
                <span class="px-2.5 py-0.5 rounded-full text-xs font-bold badge-unit">Unit ${mod.unit}</span>
                <span class="ml-1.5 text-xs font-semibold text-slate-500">${mod.subtitle}</span>
                <h3 class="text-xl font-extrabold text-slate-900 mt-1.5">${mod.title}</h3>
              </div>
              <button onclick="toggleGuidedMastered('${mod.id}')" class="px-3.5 py-2 rounded-xl text-xs font-bold transition ${isDone ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 border border-slate-200'}">
                ${isDone ? '✓ Mastered' : 'Mark Topic Mastered'}
              </button>
            </div>

            <!-- 1. Simple Language Explanation -->
            <div class="mb-5 p-4 rounded-xl bg-sky-50/70 border border-sky-200">
              <div class="text-xs font-extrabold uppercase tracking-wider text-sky-800 mb-1.5">Step 1: Simple Language Intuition</div>
              <p class="text-sm text-slate-800 leading-relaxed">${formatInline(mod.simpleExplanation)}</p>
            </div>

            <!-- 2. Exam-Ready Answer -->
            <div class="mb-5 p-4 rounded-xl bg-amber-50/60 border border-amber-200">
              <div class="text-xs font-extrabold uppercase tracking-wider text-amber-800 mb-1.5">Step 2: Exam-Ready Answer</div>
              <p class="text-sm text-slate-800 leading-relaxed">${formatInline(mod.examAnswer)}</p>
            </div>

            <!-- 3. Code Example -->
            <div class="mb-6">
              <div class="flex items-center justify-between mb-1.5">
                <span class="text-xs font-extrabold uppercase tracking-wider text-slate-600">Step 3: ${mod.codeLabel}</span>
                <button onclick="copyGuidedCode(${activeGuidedIdx})" class="text-xs font-bold text-blue-600 hover:underline">Copy Code</button>
              </div>
              <pre class="swift-code-block text-xs"><code>${window.highlightSwift(mod.codeSnippet)}</code></pre>
            </div>

            <!-- 4. Check Your Understanding Quiz -->
            <div class="pt-4 border-t border-slate-200">
              <div class="text-xs font-extrabold uppercase tracking-wider text-indigo-700 mb-3">Step 4: Quick Check Questions</div>
              <div class="space-y-4">
                ${mod.questions.map((qObj, qIdx) => {
                  const ansKey = `${mod.id}_${qIdx}`;
                  const chosen = guidedAnswers[ansKey];
                  const hasAnswered = chosen !== undefined;
                  return `
                    <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
                      <div class="font-bold text-sm text-slate-900 mb-2.5">Q${qIdx + 1}. ${formatInline(qObj.q)}</div>
                      <div class="grid grid-cols-1 gap-2">
                        ${qObj.options.map((opt, oIdx) => {
                          let cls = 'bg-white border-slate-200 text-slate-700 hover:bg-blue-50';
                          if (hasAnswered) {
                            if (oIdx === qObj.correctIndex) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
                            else if (oIdx === chosen) cls = 'bg-rose-50 border-rose-400 text-rose-900';
                          }
                          return `
                            <button onclick="answerGuidedQuestion('${mod.id}', ${qIdx}, ${oIdx})" class="text-left p-2.5 rounded-lg border text-xs transition ${cls}">
                              <span class="font-mono font-bold mr-1.5">${String.fromCharCode(65 + oIdx)}.</span> ${formatInline(opt)}
                            </button>
                          `;
                        }).join('')}
                      </div>
                      ${hasAnswered ? `
                        <div class="mt-2.5 text-xs p-2.5 rounded-lg ${chosen === qObj.correctIndex ? 'bg-emerald-100/70 text-emerald-900' : 'bg-rose-100/70 text-rose-900'}">
                          <strong>${chosen === qObj.correctIndex ? 'Correct!' : 'Review:'}</strong> ${formatInline(qObj.explanation)}
                        </div>
                      ` : ''}
                    </div>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- Prev / Next Navigation -->
            <div class="flex items-center justify-between pt-5 mt-6 border-t border-slate-200">
              <button onclick="selectGuidedModule(${Math.max(0, activeGuidedIdx - 1)})" ${activeGuidedIdx === 0 ? 'disabled' : ''} class="px-4 py-2 rounded-xl text-xs font-bold border border-slate-300 text-slate-700 disabled:opacity-40 hover:bg-slate-50">
                ← Previous Topic
              </button>
              <button onclick="selectGuidedModule(${Math.min(modules.length - 1, activeGuidedIdx + 1)})" ${activeGuidedIdx === modules.length - 1 ? 'disabled' : ''} class="px-4 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white disabled:opacity-40 hover:bg-blue-700">
                Next Topic →
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  window.selectGuidedModule = function(idx) {
    activeGuidedIdx = idx;
    renderGuided();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.toggleGuidedMastered = function(id) {
    guidedProgress[id] = !guidedProgress[id];
    saveJsonStorage(STORAGE_KEY_GUIDED, guidedProgress);
    renderGuided();
  };

  window.answerGuidedQuestion = function(modId, qIdx, optIdx) {
    guidedAnswers[`${modId}_${qIdx}`] = optIdx;
    renderGuided();
  };

  window.copyGuidedCode = function(idx) {
    const mod = window.IOS_GUIDED[idx];
    if (!mod) return;
    navigator.clipboard.writeText(mod.codeSnippet).then(() => showToast('Topic code snippet copied!'));
  };

  // 3. RENDER NOTES
  function renderNotes() {
    const container = document.getElementById('notes-content');
    if (!container) return;

    const units = window.IOS_NOTES.units.filter(u => notesUnitFilter === 'all' || String(u.number) === notesUnitFilter);
    container.innerHTML = `
      <div class="space-y-8">
        ${units.map(unit => `
          <div class="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
            <div class="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-slate-100">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-extrabold text-base shadow-sm">
                  U${unit.number}
                </div>
                <div>
                  <h2 class="text-lg sm:text-xl font-extrabold text-slate-900">${unit.title}</h2>
                  <span class="text-xs text-slate-500 font-medium">${unit.topics.length} Lecture Chapters</span>
                </div>
              </div>
              <span class="px-2.5 py-1 rounded-full text-xs font-bold ${unit.number === 1 ? 'badge-high' : 'badge-vhigh'}">${unit.priority}</span>
            </div>

            <div class="space-y-4">
              ${unit.topics.map((t, idx) => `
                <div class="border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                  <button class="w-full text-left p-4 sm:p-5 bg-slate-50 hover:bg-slate-100/80 transition flex items-center justify-between gap-4 font-bold text-slate-900 text-sm sm:text-base" onclick="this.nextElementSibling.classList.toggle('open'); this.querySelector('.arrow-icon').classList.toggle('rotate-180');">
                    <span class="flex items-center gap-2.5">
                      <span class="w-6 h-6 rounded-md bg-blue-100 text-blue-700 text-xs flex items-center justify-center font-extrabold">${idx + 1}</span>
                      ${t.name}
                    </span>
                    <svg class="arrow-icon w-5 h-5 text-slate-400 flex-shrink-0 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                  </button>
                  <div class="accordion-content open p-5 sm:p-6 bg-white border-t border-slate-200 text-sm text-slate-700">
                    ${parseMarkdown(t.content)}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  window.filterNotesUnit = function(unitVal) {
    notesUnitFilter = unitVal;
    document.querySelectorAll('.notes-unit-btn').forEach(btn => {
      if (btn.getAttribute('data-unit') === unitVal) {
        btn.classList.add('bg-blue-600', 'text-white');
        btn.classList.remove('bg-slate-100', 'text-slate-600');
      } else {
        btn.classList.remove('bg-blue-600', 'text-white');
        btn.classList.add('bg-slate-100', 'text-slate-600');
      }
    });
    renderNotes();
  };

  window.expandAllNotes = function() {
    document.querySelectorAll('#notes-content .accordion-content').forEach(el => el.classList.add('open'));
    document.querySelectorAll('#notes-content .arrow-icon').forEach(ic => ic.classList.add('rotate-180'));
  };

  window.collapseAllNotes = function() {
    document.querySelectorAll('#notes-content .accordion-content').forEach(el => el.classList.remove('open'));
    document.querySelectorAll('#notes-content .arrow-icon').forEach(ic => ic.classList.remove('rotate-180'));
  };

  // 4. RENDER SWIFT PROGRAMS LAB
  function renderPrograms() {
    const container = document.getElementById('programs-content');
    if (!container || !window.IOS_PROGRAMS) return;

    const list = window.IOS_PROGRAMS.filter(p => progUnitFilter === 'all' || String(p.unit) === progUnitFilter);

    container.innerHTML = `
      <div class="bg-gradient-to-r from-indigo-700 via-blue-700 to-slate-900 text-white rounded-2xl p-6 sm:p-7 mb-6 shadow-lg">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-indigo-100 text-xs font-bold uppercase tracking-wider mb-2 border border-white/20">
              Practical &amp; Coding Exam Bank
            </div>
            <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight">Swift UIKit Programs Lab (11 Programs)</h2>
            <p class="text-indigo-100 text-sm mt-1">All 8 core exam programs + 3 bonus implementations with Storyboard checklist and "Practice Without Looking" toggle.</p>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${['all', '1', '2', '3'].map(u => `
              <button onclick="filterProgramsUnit('${u}')" class="px-3 py-1.5 rounded-lg text-xs font-bold transition ${progUnitFilter === u ? 'bg-white text-indigo-800 shadow' : 'bg-white/15 text-white hover:bg-white/25'}">
                ${u === 'all' ? 'All Units (11)' : 'Unit ' + u}
              </button>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="space-y-6">
        ${list.map(p => `
          <div class="study-card rounded-2xl overflow-hidden shadow-sm">
            <div class="p-5 sm:p-6 border-b border-slate-100 flex flex-wrap items-start justify-between gap-3">
              <div>
                <div class="flex flex-wrap items-center gap-2 mb-2">
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-100 text-indigo-800">Program ${p.number}</span>
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold badge-unit">Unit ${p.unit}</span>
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-bold badge-10m">${p.priority}</span>
                </div>
                <h3 class="text-lg sm:text-xl font-extrabold text-slate-900">${p.title}</h3>
                <p class="text-xs sm:text-sm text-slate-600 mt-1">${formatInline(p.question)}</p>
                <div class="flex flex-wrap gap-1.5 mt-3">
                  ${p.concepts.map(c => `<span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-mono font-semibold">${c}</span>`).join('')}
                </div>
              </div>
              <div class="flex items-center gap-2">
                <button onclick="toggleBlindPractice('${p.id}')" id="blind-btn-${p.id}" class="px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold transition">
                  Hide Code (Practice)
                </button>
                <button onclick="copyProgramCode('${p.id}')" class="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition">
                  Copy Swift
                </button>
              </div>
            </div>

            <div class="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 bg-slate-50/50">
              <div class="lg:col-span-7">
                <div id="prog-code-wrap-${p.id}">
                  <pre class="swift-code-block text-xs m-0"><code>${window.highlightSwift(p.code)}</code></pre>
                </div>
                <div id="prog-blind-wrap-${p.id}" class="hidden">
                  <div class="p-3 bg-amber-50 border border-amber-200 rounded-t-xl text-xs font-bold text-amber-900">
                    Self-Test Mode: Try writing the complete Swift class from memory below, then click "Reveal Code" to compare!
                  </div>
                  <textarea rows="10" placeholder="import UIKit&#10;&#10;class ViewController: UIViewController {&#10;    // Write @IBOutlet, viewDidLoad, and @IBAction here...&#10;}" class="w-full p-3.5 font-mono text-xs bg-slate-900 text-emerald-300 rounded-b-xl border border-slate-700 focus:outline-none"></textarea>
                </div>
              </div>

              <div class="lg:col-span-5 space-y-3 text-xs">
                <div class="p-3.5 rounded-xl bg-white border border-slate-200">
                  <div class="font-extrabold text-slate-800 uppercase tracking-wider text-[11px] mb-1.5">Storyboard Connection Checklist</div>
                  <ul class="space-y-1 text-slate-600 list-disc ml-4">
                    ${p.storyboardSetup.map(st => `<li>${formatInline(st)}</li>`).join('')}
                  </ul>
                </div>

                <div class="p-3.5 rounded-xl bg-white border border-slate-200">
                  <div class="font-extrabold text-slate-800 uppercase tracking-wider text-[11px] mb-1.5">Code Explanation</div>
                  <ul class="space-y-1 text-slate-600 list-disc ml-4">
                    ${p.explanation.map(ex => `<li>${formatInline(ex)}</li>`).join('')}
                  </ul>
                </div>

                <div class="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950">
                  <span class="font-extrabold uppercase tracking-wider text-[11px] block mb-0.5">Expected Output</span>
                  ${formatInline(p.expectedOutput)}
                </div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  window.filterProgramsUnit = function(u) {
    progUnitFilter = u;
    renderPrograms();
  };

  window.toggleBlindPractice = function(id) {
    const codeWrap = document.getElementById(`prog-code-wrap-${id}`);
    const blindWrap = document.getElementById(`prog-blind-wrap-${id}`);
    const btn = document.getElementById(`blind-btn-${id}`);
    if (!codeWrap || !blindWrap || !btn) return;
    const isHiding = !codeWrap.classList.contains('hidden');
    codeWrap.classList.toggle('hidden');
    blindWrap.classList.toggle('hidden');
    btn.innerText = isHiding ? 'Reveal Code' : 'Hide Code (Practice)';
  };

  window.copyProgramCode = function(id) {
    const prog = window.IOS_PROGRAMS.find(p => p.id === id);
    if (!prog) return;
    navigator.clipboard.writeText(prog.code).then(() => showToast(`Program ${prog.number} code copied!`));
  };

  // 5. RENDER Q&A BANK
  function renderQuestions() {
    const container = document.getElementById('questions-list');
    if (!container) return;

    let allQuestions = [];
    window.IOS_QUESTIONS.shortAnswers.forEach(q => allQuestions.push({ ...q, type: '2m', markLabel: '2 Marks (Short)' }));
    window.IOS_QUESTIONS.mediumAnswers.forEach(q => allQuestions.push({ ...q, type: '5m', markLabel: '5 Marks (Descriptive)' }));
    window.IOS_QUESTIONS.longAnswers.forEach(q => allQuestions.push({ ...q, type: '10m', markLabel: '10 Marks (Long)' }));

    const filtered = allQuestions.filter(q => {
      const matchType = qFilterType === 'all' || q.type === qFilterType;
      const matchUnit = qFilterUnit === 'all' || String(q.unit) === qFilterUnit;
      const term = qSearchTerm.trim().toLowerCase();
      const matchSearch = !term || q.question.toLowerCase().includes(term) || q.answer.toLowerCase().includes(term);
      return matchType && matchUnit && matchSearch;
    });

    const countEl = document.getElementById('questions-count');
    if (countEl) countEl.innerText = `${filtered.length} Questions Found`;

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="p-12 text-center bg-white rounded-2xl border border-slate-200 text-slate-500">
          <p class="font-semibold text-base">No questions match your current filters.</p>
          <button onclick="resetQuestionFilters()" class="mt-3 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold hover:bg-blue-100">Reset Filters</button>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map((q, idx) => {
      let badgeClass = 'badge-2m';
      if (q.type === '5m') badgeClass = 'badge-5m';
      if (q.type === '10m') badgeClass = 'badge-10m';

      return `
        <div class="study-card rounded-2xl overflow-hidden mb-4 shadow-sm" id="qcard-${q.id}">
          <div class="p-5 sm:p-6 bg-white cursor-pointer select-none" onclick="toggleAnswer('${q.id}')">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div class="flex items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-full text-xs font-bold ${badgeClass}">${q.markLabel}</span>
                <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold badge-unit">Unit ${q.unit}</span>
              </div>
              <span class="text-xs text-blue-600 font-semibold hover:underline flex items-center gap-1">
                <span>View Model Answer</span>
                <svg class="w-4 h-4 transition-transform duration-200 icon-${q.id}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
              </span>
            </div>
            <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
              <span class="text-slate-400 font-mono mr-1">Q${idx + 1}.</span> ${formatInline(q.question)}
            </h3>
          </div>
          <div id="ans-${q.id}" class="accordion-content bg-slate-50/70 border-t border-slate-200 px-5 sm:px-7 text-sm text-slate-800">
            <div class="mb-3 flex items-center justify-between pb-2 border-b border-slate-200/80">
              <span class="text-xs font-bold uppercase tracking-wider text-slate-500">Exam-Ready Model Answer</span>
              <button onclick="copyAnswerText('${q.id}')" class="text-xs text-slate-600 hover:text-blue-600 flex items-center gap-1 font-bold">
                Copy Answer
              </button>
            </div>
            <div class="parsed-answer-content">${parseMarkdown(q.answer)}</div>
          </div>
        </div>
      `;
    }).join('');
  }

  window.toggleAnswer = function(id) {
    const el = document.getElementById('ans-' + id);
    const icon = document.querySelector('.icon-' + id);
    if (!el) return;
    el.classList.toggle('open');
    if (icon) icon.classList.toggle('rotate-180');
  };

  window.copyAnswerText = function(id) {
    const el = document.querySelector(`#ans-${id} .parsed-answer-content`);
    if (!el) return;
    navigator.clipboard.writeText(el.innerText).then(() => showToast('Model answer copied to clipboard!'));
  };

  window.expandAllAnswers = function() {
    document.querySelectorAll('#questions-list .accordion-content').forEach(el => el.classList.add('open'));
    document.querySelectorAll('#questions-list svg[class*="icon-"]').forEach(ic => ic.classList.add('rotate-180'));
  };

  window.collapseAllAnswers = function() {
    document.querySelectorAll('#questions-list .accordion-content').forEach(el => el.classList.remove('open'));
    document.querySelectorAll('#questions-list svg[class*="icon-"]').forEach(ic => ic.classList.remove('rotate-180'));
  };

  window.resetQuestionFilters = function() {
    qFilterType = 'all';
    qFilterUnit = 'all';
    qSearchTerm = '';
    const searchInput = document.getElementById('question-search-input');
    if (searchInput) searchInput.value = '';
    document.querySelectorAll('.filter-type-btn').forEach(b => {
      b.classList.remove('bg-blue-600', 'text-white');
      b.classList.add('bg-slate-100', 'text-slate-600');
    });
    const allTypeBtn = document.querySelector('.filter-type-btn[data-val="all"]');
    if (allTypeBtn) {
      allTypeBtn.classList.add('bg-blue-600', 'text-white');
      allTypeBtn.classList.remove('bg-slate-100', 'text-slate-600');
    }
    document.querySelectorAll('.filter-unit-btn').forEach(b => {
      b.classList.remove('bg-indigo-600', 'text-white');
      b.classList.add('bg-slate-100', 'text-slate-600');
    });
    const allUnitBtn = document.querySelector('.filter-unit-btn[data-val="all"]');
    if (allUnitBtn) {
      allUnitBtn.classList.add('bg-indigo-600', 'text-white');
      allUnitBtn.classList.remove('bg-slate-100', 'text-slate-600');
    }
    renderQuestions();
  };

  // 6. RENDER 60-MARK MOCK PAPERS SIMULATOR
  function renderMockSelector() {
    const container = document.getElementById('mock-paper-container');
    if (!container) return;

    const paper = window.IOS_MOCKS.find(m => m.id === activeMockId) || window.IOS_MOCKS[0];
    const doneMap = mockProgress[paper.id] || {};
    const doneCount = Object.values(doneMap).filter(Boolean).length;
    const totalCount = paper.totalQuestions;
    const pct = Math.round((doneCount / totalCount) * 100);

    container.innerHTML = `
      <div class="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-sm mb-6">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 mb-4 border-b border-slate-100">
          <div>
            <div class="flex items-center gap-2 mb-1">
              <span class="px-2.5 py-0.5 rounded bg-blue-100 text-blue-800 text-xs font-bold font-mono">${paper.code}</span>
              <span class="text-xs text-slate-500 font-medium">60-Mark EST Simulator</span>
            </div>
            <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900">${paper.title}</h2>
          </div>

          <div class="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl">
            ${window.IOS_MOCKS.map(m => `
              <button class="px-3 py-1.5 rounded-lg text-xs font-bold transition ${m.id === activeMockId ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'}" onclick="selectMock('${m.id}')">
                ${m.id.toUpperCase()}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200 text-center mb-4">
          <div><span class="text-xs text-slate-500 block">Total Marks</span><strong class="text-base text-slate-800">${paper.totalMarks} Marks</strong></div>
          <div><span class="text-xs text-slate-500 block">Duration</span><strong class="text-base text-slate-800">${paper.duration}</strong></div>
          <div><span class="text-xs text-slate-500 block">Breakdown</span><strong class="text-xs sm:text-sm text-slate-800">${paper.breakdownLabel}</strong></div>
          <div><span class="text-xs text-slate-500 block">Progress</span><strong class="text-base text-emerald-700">${doneCount} / ${totalCount} completed</strong></div>
        </div>

        <!-- Progress Bar -->
        <div class="mb-4">
          <div class="flex items-center justify-between text-xs font-bold text-slate-600 mb-1">
            <span>Paper Completion Progress</span>
            <span>${doneCount} / ${totalCount} questions completed (${pct}%)</span>
          </div>
          <div class="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
            <div class="h-full bg-emerald-500 transition-all duration-300" style="width: ${pct}%"></div>
          </div>
        </div>

        <div class="text-xs text-slate-600">
          <strong>Instructions:</strong> ${paper.instructions.join(' • ')}
        </div>
      </div>

      <div class="space-y-6">
        ${paper.sections.map(sec => `
          <div class="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-sm">
            <div class="flex flex-wrap items-center justify-between gap-2 pb-3 mb-5 border-b border-slate-100">
              <h3 class="text-lg font-extrabold text-slate-900">${sec.sectionName}</h3>
              <span class="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700">${sec.rule}</span>
            </div>

            <div class="space-y-5">
              ${sec.questions.map(q => {
                let badgeClass = 'badge-2m';
                if (q.marks === 5) badgeClass = 'badge-5m';
                if (q.marks === 10) badgeClass = 'badge-10m';
                const checked = !!(doneMap[q.qNum]);

                return `
                  <div class="border rounded-xl overflow-hidden transition ${checked ? 'border-emerald-300 bg-emerald-50/20' : 'border-slate-200 bg-white'} shadow-sm">
                    <div class="p-5">
                      <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <div class="flex items-center gap-2">
                          <span class="px-2.5 py-0.5 rounded-full text-xs font-bold ${badgeClass}">${q.marks} Marks</span>
                          <span class="px-2 py-0.5 rounded text-xs font-semibold bg-slate-100 text-slate-600">Unit ${q.unit}</span>
                        </div>
                        <label class="inline-flex items-center gap-2 text-xs font-bold cursor-pointer px-2.5 py-1 rounded-lg ${checked ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">
                          <input type="checkbox" ${checked ? 'checked' : ''} onchange="toggleMockQuestionDone('${paper.id}', ${q.qNum}, this.checked)" class="rounded text-emerald-600">
                          <span>${checked ? 'Completed' : 'Mark Completed'}</span>
                        </label>
                      </div>

                      <h4 class="font-bold text-slate-900 text-base leading-snug mb-3">
                        <span class="text-blue-600 font-mono mr-1">Q${q.qNum}.</span> ${formatInline(q.text)}
                      </h4>

                      <div class="p-3 bg-amber-50/70 rounded-lg border border-amber-200/80 text-xs text-amber-900 mb-3">
                        <strong>Marking Scheme:</strong> ${formatInline(q.markingScheme)}
                      </div>

                      <button class="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1.5" onclick="const ans = document.getElementById('mock-ans-${paper.id}-${q.qNum}'); ans.classList.toggle('open'); this.querySelector('.mock-btn-text').innerText = ans.classList.contains('open') ? 'Hide Model Solution' : 'View Model Solution';">
                        <span class="mock-btn-text">View Model Solution</span>
                      </button>
                    </div>

                    <div id="mock-ans-${paper.id}-${q.qNum}" class="accordion-content bg-slate-50/90 border-t border-slate-200 px-5 sm:px-6 text-sm text-slate-800">
                      <div class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Model Solution:</div>
                      ${parseMarkdown(q.solution)}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    `;
    updateHeaderProgress();
  }

  window.selectMock = function(mockId) {
    activeMockId = mockId;
    renderMockSelector();
  };

  window.toggleMockQuestionDone = function(paperId, qNum, val) {
    if (!mockProgress[paperId]) mockProgress[paperId] = {};
    mockProgress[paperId][qNum] = val;
    saveJsonStorage(STORAGE_KEY_MOCK, mockProgress);
    renderMockSelector();
  };

  window.resetCurrentMockProgress = function() {
    mockProgress[activeMockId] = {};
    saveJsonStorage(STORAGE_KEY_MOCK, mockProgress);
    renderMockSelector();
    showToast('Mock paper progress reset to 0!');
  };

  // Exam Timer
  function updateTimerDisplay() {
    const hrs = Math.floor(mockSecondsLeft / 3600);
    const mins = Math.floor((mockSecondsLeft % 3600) / 60);
    const secs = mockSecondsLeft % 60;
    const formatted = `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    const el = document.getElementById('exam-timer-display');
    if (el) el.innerText = formatted;
  }

  window.toggleMockTimer = function() {
    const btn = document.getElementById('btn-timer-toggle');
    if (isTimerRunning) {
      clearInterval(mockTimerInterval);
      isTimerRunning = false;
      if (btn) btn.innerText = 'Resume';
    } else {
      mockTimerInterval = setInterval(() => {
        if (mockSecondsLeft > 0) {
          mockSecondsLeft--;
          updateTimerDisplay();
        } else {
          clearInterval(mockTimerInterval);
          isTimerRunning = false;
          showToast("Time's up! 3-hour EST exam completed.");
        }
      }, 1000);
      isTimerRunning = true;
      if (btn) btn.innerText = 'Pause';
    }
  };

  window.resetMockTimer = function() {
    clearInterval(mockTimerInterval);
    isTimerRunning = false;
    mockSecondsLeft = 3 * 3600;
    updateTimerDisplay();
    const btn = document.getElementById('btn-timer-toggle');
    if (btn) btn.innerText = 'Start 3-Hour Exam';
  };

  // Init on DOMContentLoaded
  document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('question-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        qSearchTerm = e.target.value;
        renderQuestions();
      });
    }

    document.querySelectorAll('.filter-type-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-type-btn').forEach(b => {
          b.classList.remove('bg-blue-600', 'text-white');
          b.classList.add('bg-slate-100', 'text-slate-600');
        });
        btn.classList.add('bg-blue-600', 'text-white');
        btn.classList.remove('bg-slate-100', 'text-slate-600');
        qFilterType = btn.getAttribute('data-val');
        renderQuestions();
      });
    });

    document.querySelectorAll('.filter-unit-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-unit-btn').forEach(b => {
          b.classList.remove('bg-indigo-600', 'text-white');
          b.classList.add('bg-slate-100', 'text-slate-600');
        });
        btn.classList.add('bg-indigo-600', 'text-white');
        btn.classList.remove('bg-slate-100', 'text-slate-600');
        qFilterUnit = btn.getAttribute('data-val');
        renderQuestions();
      });
    });

    renderBlueprint();
    renderGuided();
    renderNotes();
    renderPrograms();
    renderQuestions();
    renderMockSelector();
    if (window.IOS_SIMULATOR) window.IOS_SIMULATOR.render();
    updateTimerDisplay();
    updateHeaderProgress();
  });
})();
