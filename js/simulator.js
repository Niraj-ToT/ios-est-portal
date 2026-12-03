// Interactive iPhone UIKit Sandbox & Auto Layout Constraint Visualizer
window.IOS_SIMULATOR = {
  state: {
    activeApp: 'hello', // 'hello', 'welcome', 'darkmode', 'slider', 'gesture'
    showSafeArea: true,
    helloClicked: false,
    welcomeName: '',
    welcomeOutput: 'Welcome output appears here',
    darkModeOn: false,
    sliderValue: 65,
    securePassword: false,
    gestureStatus: 'Tap, Swipe, or Hold inside pad',
    // Auto Layout Debugger state
    device: 'iphone15', // 'iphone15' or 'iphonese'
    orientation: 'portrait', // 'portrait' or 'landscape'
    alCenterH: true,
    alBottom40: true,
    alWidth150: true,
    alHeight50: true,
    alConflictWidth200: false,
    alMisplaced: false
  },

  appCodes: {
    hello: {
      title: "App 1: Hello World (UIButton + UILabel)",
      code: `@IBOutlet weak var messageLabel: UILabel!\n\n@IBAction func clickMeTapped(_ sender: UIButton) {\n    messageLabel.text = "Button Clicked!"\n}`
    },
    welcome: {
      title: "App 2: Name Input & Welcome (UITextField)",
      code: `@IBOutlet weak var nameTextField: UITextField!\n@IBOutlet weak var messageLabel: UILabel!\n\n@IBAction func submitButtonTapped(_ sender: UIButton) {\n    let name = nameTextField.text ?? ""\n    messageLabel.text = name.isEmpty ? "Please enter your name" : "Welcome, \\(name)!"\n}`
    },
    darkmode: {
      title: "App 3: Dark Mode Toggle (UISwitch)",
      code: `@IBAction func switchChanged(_ sender: UISwitch) {\n    if sender.isOn {\n        statusLabel.text = "Dark Mode ON"\n        view.backgroundColor = .black\n        statusLabel.textColor = .white\n    } else {\n        statusLabel.text = "Dark Mode OFF"\n        view.backgroundColor = .white\n        statusLabel.textColor = .black\n    }\n}`
    },
    slider: {
      title: "App 4: Volume Control (UISlider)",
      code: `@IBAction func sliderValueChanged(_ sender: UISlider) {\n    let value = Int(sender.value)\n    valueLabel.text = "Volume: \\(value)"\n}`
    },
    gesture: {
      title: "App 5: Gesture Recognizer Pad",
      code: `@IBAction func screenTapped(_ sender: UITapGestureRecognizer) {\n    infoLabel.text = "Screen Tapped"\n}\n@IBAction func swipeDetected(_ sender: UISwipeGestureRecognizer) {\n    infoLabel.text = "Swiped Successfully"\n}`
    }
  },

  render: function() {
    const container = document.getElementById('simulator-content');
    if (!container) return;

    container.innerHTML = `
      <div class="mb-6 bg-gradient-to-r from-slate-900 via-sky-900 to-indigo-900 text-white rounded-2xl p-6 sm:p-7 shadow-lg">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 text-sky-200 text-xs font-bold uppercase tracking-wider mb-2 border border-sky-400/30">
          Interactive Exam Lab
        </div>
        <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight">iOS UIKit Simulator &amp; Auto Layout Debugger</h2>
        <p class="text-sky-100 text-sm mt-1 max-w-2xl">
          Test live UIKit controls inside an iPhone bezel, toggle Safe Area boundaries, trigger Gesture Recognizers, and diagnose Blue / Orange / Red Auto Layout constraints.
        </p>
      </div>

      <div class="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div id="sim-live-panel" class="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col"></div>
        <div id="sim-al-panel" class="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col"></div>
      </div>
    `;

    this.renderLivePanel();
    this.renderAutoLayoutPanel();
  },

  renderLivePanel: function() {
    const panel = document.getElementById('sim-live-panel');
    if (!panel) return;
    const s = this.state;
    const isDark = s.activeApp === 'darkmode' && s.darkModeOn;
    const appMeta = this.appCodes[s.activeApp];

    panel.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-100">
        <div>
          <h3 class="font-extrabold text-slate-900 text-lg">1. Live UIKit Controls Simulator</h3>
          <p class="text-xs text-slate-500">Select an exam program below and interact with it live.</p>
        </div>
        <label class="inline-flex items-center gap-2 text-xs font-semibold text-sky-700 bg-sky-50 px-3 py-1.5 rounded-lg border border-sky-200 cursor-pointer">
          <input type="checkbox" ${s.showSafeArea ? 'checked' : ''} onchange="window.IOS_SIMULATOR.toggleSafeArea(this.checked)" class="rounded text-sky-600">
          Show Safe Area
        </label>
      </div>

      <!-- App Switcher Pills -->
      <div class="flex flex-wrap gap-1.5 mb-5">
        ${[
          { id: 'hello', label: '1. UIButton' },
          { id: 'welcome', label: '2. UITextField' },
          { id: 'darkmode', label: '3. UISwitch' },
          { id: 'slider', label: '4. UISlider' },
          { id: 'gesture', label: '5. Gestures' }
        ].map(tab => `
          <button onclick="window.IOS_SIMULATOR.setApp('${tab.id}')" class="px-3 py-1.5 rounded-lg text-xs font-bold transition ${s.activeApp === tab.id ? 'bg-blue-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">
            ${tab.label}
          </button>
        `).join('')}
      </div>

      <!-- iPhone Frame -->
      <div class="iphone-frame mb-5">
        <div class="iphone-screen ${isDark ? 'bg-slate-950 text-white' : 'bg-white text-slate-900'}">
          <div class="px-4 pt-1 pb-2 flex items-center justify-between text-[10px] font-bold ${s.showSafeArea ? 'bg-rose-500/10' : ''}">
            <span>9:41</span>
            <div class="dynamic-island"></div>
            <span>5G 100%</span>
          </div>

          <div class="flex-1 mx-2 my-1 rounded-xl p-4 flex flex-col justify-center items-center text-center relative ${s.showSafeArea ? 'safe-area-guide' : ''}">
            ${s.showSafeArea ? `<span class="absolute top-1.5 left-2 text-[9px] font-mono font-bold text-sky-600 uppercase">Safe Area (safeAreaLayoutGuide)</span>` : ''}
            ${this.renderActiveAppUI()}
          </div>

          <div class="pt-1 pb-1 ${s.showSafeArea ? 'bg-rose-500/10' : ''}">
            <div class="home-indicator"></div>
          </div>
        </div>
      </div>

      <div class="mt-auto">
        <div class="text-xs font-bold text-slate-700 mb-1">${appMeta.title}</div>
        <pre class="swift-code-block text-xs"><code>${window.highlightSwift ? window.highlightSwift(appMeta.code) : appMeta.code}</code></pre>
      </div>
    `;
  },

  renderAutoLayoutPanel: function() {
    const panel = document.getElementById('sim-al-panel');
    if (!panel) return;
    const s = this.state;

    let alStatus = 'blue';
    let alTitle = 'BLUE LINES — Layout Valid & Satisfied';
    let alDesc = 'All horizontal, vertical, width, and height rules uniquely determine the button frame inside Safe Area.';

    if (s.alConflictWidth200 && s.alWidth150) {
      alStatus = 'red';
      alTitle = 'RED LINES — Conflicting Constraints!';
      alDesc = 'Contradiction: Width = 150 AND Width = 200 cannot both be satisfied simultaneously.';
    } else if (!s.alCenterH || !s.alBottom40 || (!s.alWidth150 && !s.alConflictWidth200) || !s.alHeight50) {
      alStatus = 'red';
      alTitle = 'RED LINES — Ambiguous Layout (Missing Constraints)';
      const missing = [];
      if (!s.alCenterH) missing.push('Horizontal X position');
      if (!s.alBottom40) missing.push('Vertical Y position');
      if (!s.alWidth150 && !s.alConflictWidth200) missing.push('Width');
      if (!s.alHeight50) missing.push('Height');
      alDesc = `Insufficient constraints! Auto Layout cannot compute: ${missing.join(', ')}.`;
    } else if (s.alMisplaced) {
      alStatus = 'orange';
      alTitle = 'ORANGE LINES — Misplaced View on Canvas';
      alDesc = 'Constraints are valid, but the button frame on Canvas does not match them. Click "Update Frames" to fix!';
    }

    const statusBadgeClass = alStatus === 'blue'
      ? 'bg-blue-50 border-blue-300 text-blue-900'
      : alStatus === 'orange'
        ? 'bg-amber-50 border-amber-300 text-amber-900'
        : 'bg-rose-50 border-rose-300 text-rose-900';

    const btnBorderClass = alStatus === 'blue'
      ? 'ring-2 ring-blue-500 ring-offset-2'
      : alStatus === 'orange'
        ? 'ring-2 ring-amber-500 ring-offset-2'
        : 'ring-2 ring-rose-500 ring-offset-2';

    const isLandscape = s.orientation === 'landscape';
    const isNotch = s.device === 'iphone15';

    panel.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-100">
        <div>
          <h3 class="font-extrabold text-slate-900 text-lg">2. Auto Layout &amp; Constraints Debugger</h3>
          <p class="text-xs text-slate-500">Test Blue, Orange (Update Frames), Red (Ambiguous vs Conflicting).</p>
        </div>
        <div class="flex gap-1.5">
          <button onclick="window.IOS_SIMULATOR.setDevice('iphone15')" class="px-2.5 py-1 rounded-lg text-xs font-bold ${isNotch ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'}">iPhone 15</button>
          <button onclick="window.IOS_SIMULATOR.setDevice('iphonese')" class="px-2.5 py-1 rounded-lg text-xs font-bold ${!isNotch ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'}">iPhone SE</button>
          <button onclick="window.IOS_SIMULATOR.toggleOrientation()" class="px-2.5 py-1 rounded-lg text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100">
            ${isLandscape ? 'Landscape ↔' : 'Portrait ↕'}
          </button>
        </div>
      </div>

      <div class="p-3.5 rounded-xl border ${statusBadgeClass} mb-4">
        <div class="font-extrabold text-xs uppercase tracking-wide">${alTitle}</div>
        <div class="text-xs mt-1">${alDesc}</div>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4 text-xs">
        <label class="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-200 cursor-pointer">
          <input type="checkbox" ${s.alCenterH ? 'checked' : ''} onchange="window.IOS_SIMULATOR.toggleConstraint('alCenterH', this.checked)">
          <span class="font-semibold">Center Horizontally</span>
        </label>
        <label class="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-200 cursor-pointer">
          <input type="checkbox" ${s.alBottom40 ? 'checked' : ''} onchange="window.IOS_SIMULATOR.toggleConstraint('alBottom40', this.checked)">
          <span class="font-semibold">Bottom = 40</span>
        </label>
        <label class="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-200 cursor-pointer">
          <input type="checkbox" ${s.alWidth150 ? 'checked' : ''} onchange="window.IOS_SIMULATOR.toggleConstraint('alWidth150', this.checked)">
          <span class="font-semibold">Width = 150</span>
        </label>
        <label class="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-200 cursor-pointer">
          <input type="checkbox" ${s.alHeight50 ? 'checked' : ''} onchange="window.IOS_SIMULATOR.toggleConstraint('alHeight50', this.checked)">
          <span class="font-semibold">Height = 50</span>
        </label>
        <label class="flex items-center gap-2 p-2 rounded-lg bg-rose-50 border border-rose-200 cursor-pointer">
          <input type="checkbox" ${s.alConflictWidth200 ? 'checked' : ''} onchange="window.IOS_SIMULATOR.toggleConstraint('alConflictWidth200', this.checked)">
          <span class="font-semibold text-rose-800">+ Width = 200 (Conflict)</span>
        </label>
        <label class="flex items-center gap-2 p-2 rounded-lg bg-amber-50 border border-amber-200 cursor-pointer">
          <input type="checkbox" ${s.alMisplaced ? 'checked' : ''} onchange="window.IOS_SIMULATOR.toggleConstraint('alMisplaced', this.checked)">
          <span class="font-semibold text-amber-800">Misplace View (Orange)</span>
        </label>
      </div>

      <div class="flex flex-wrap gap-2 mb-5">
        <button onclick="window.IOS_SIMULATOR.updateFrames()" class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold shadow-sm transition">
          Resolve Auto Layout → Update Frames
        </button>
        <button onclick="window.IOS_SIMULATOR.resetAL()" class="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition">
          Reset Valid (Blue)
        </button>
      </div>

      <div class="flex-grow flex items-center justify-center bg-slate-100 rounded-xl p-4 border border-slate-200 overflow-x-auto">
        <div class="bg-slate-900 rounded-[28px] p-2.5 shadow-xl transition-all duration-300 ${isLandscape ? 'w-[420px] h-[220px]' : 'w-[240px] h-[360px]'}">
          <div class="w-full h-full bg-white rounded-[20px] relative overflow-hidden flex flex-col">
            ${isNotch ? `
              <div class="h-7 flex items-center justify-center bg-rose-500/10">
                <div class="w-16 h-3.5 bg-slate-900 rounded-full"></div>
              </div>
            ` : `
              <div class="h-5 flex items-center justify-between px-3 bg-slate-100 text-[9px] font-bold text-slate-500">
                <span>Carrier</span><span>9:41</span><span>100%</span>
              </div>
            `}

            <div class="flex-1 m-1.5 border-2 border-dashed border-sky-400 bg-sky-50/40 rounded-lg relative flex flex-col items-center justify-end pb-5">
              <span class="absolute top-1.5 left-2 text-[9px] font-bold text-sky-600">Safe Area</span>
              <div class="transition-all duration-300 flex items-center justify-center rounded-lg bg-blue-600 text-white text-xs font-bold shadow ${btnBorderClass}"
                   style="
                     width: ${s.alWidth150 ? '150px' : (s.alConflictWidth200 ? '180px' : '90px')};
                     height: ${s.alHeight50 ? '44px' : '32px'};
                     transform: ${s.alMisplaced ? 'translate(38px, -75px)' : (!s.alCenterH ? 'translateX(-30px)' : 'none')};
                     margin-bottom: ${s.alBottom40 ? '16px' : '0px'};
                   ">
                Login Button
              </div>
            </div>

            ${isNotch ? `<div class="h-4 flex items-center justify-center bg-rose-500/10"><div class="w-20 h-1 bg-slate-400 rounded-full"></div></div>` : ''}
          </div>
        </div>
      </div>
    `;
  },

  renderActiveAppUI: function() {
    const s = this.state;
    if (s.activeApp === 'hello') {
      return `
        <div class="space-y-5 w-full">
          <div class="text-[11px] font-mono text-slate-400">UILabel (@IBOutlet messageLabel)</div>
          <div id="sim-hello-label" class="text-xl font-extrabold text-slate-900 p-3 rounded-xl bg-slate-100 border border-slate-200">
            ${s.helloClicked ? 'Button Clicked!' : 'Hello World!'}
          </div>
          <button onclick="window.IOS_SIMULATOR.triggerHello()" class="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold text-sm shadow transition">
            Click Me! (UIButton)
          </button>
          <button onclick="window.IOS_SIMULATOR.resetHello()" class="text-[11px] text-slate-500 underline">Reset Label</button>
        </div>
      `;
    }

    if (s.activeApp === 'welcome') {
      return `
        <div class="space-y-3.5 w-full">
          <div class="text-[11px] font-mono text-slate-400">UITextField + UIButton + UILabel</div>
          <input id="sim-name-input" type="${s.securePassword ? 'password' : 'text'}" value="${this.escapeAttr(s.welcomeName)}" oninput="window.IOS_SIMULATOR.updateWelcomeName(this.value)" placeholder="Enter your name" class="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500">
          <label class="flex items-center justify-center gap-1.5 text-[11px] text-slate-600 cursor-pointer">
            <input type="checkbox" ${s.securePassword ? 'checked' : ''} onchange="window.IOS_SIMULATOR.toggleSecure(this.checked)">
            <code>isSecureTextEntry = ${s.securePassword}</code>
          </label>
          <button onclick="window.IOS_SIMULATOR.submitName()" class="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-bold text-sm shadow transition">
            Submit Name
          </button>
          <div id="sim-welcome-label" class="p-3 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-900 font-bold text-sm">
            ${this.escapeAttr(s.welcomeOutput)}
          </div>
        </div>
      `;
    }

    if (s.activeApp === 'darkmode') {
      return `
        <div class="space-y-5 w-full">
          <div class="text-[11px] font-mono ${s.darkModeOn ? 'text-slate-400' : 'text-slate-500'}">UISwitch (sender.isOn = ${s.darkModeOn})</div>
          <div class="text-xl font-extrabold ${s.darkModeOn ? 'text-white' : 'text-slate-900'}">
            ${s.darkModeOn ? 'Dark Mode ON' : 'Dark Mode OFF'}
          </div>
          <div class="flex items-center justify-center gap-3">
            <span class="text-xs font-semibold">Toggle UISwitch:</span>
            <button onclick="window.IOS_SIMULATOR.toggleDarkMode()" class="w-14 h-8 rounded-full p-1 transition-colors ${s.darkModeOn ? 'bg-emerald-500' : 'bg-slate-300'} flex items-center">
              <div class="w-6 h-6 bg-white rounded-full shadow transform transition-transform ${s.darkModeOn ? 'translate-x-6' : 'translate-x-0'}"></div>
            </button>
          </div>
        </div>
      `;
    }

    if (s.activeApp === 'slider') {
      return `
        <div class="space-y-5 w-full">
          <div class="text-[11px] font-mono text-slate-400">UISlider (0 to 100)</div>
          <div id="sim-slider-label" class="text-2xl font-extrabold text-slate-900">
            Volume: ${s.sliderValue}
          </div>
          <input type="range" min="0" max="100" value="${s.sliderValue}" oninput="window.IOS_SIMULATOR.updateSlider(this.value)" class="w-full accent-blue-600 cursor-pointer">
          <div class="flex justify-between text-[10px] font-mono text-slate-400">
            <span>minimumValue: 0</span>
            <span>maximumValue: 100</span>
          </div>
        </div>
      `;
    }

    if (s.activeApp === 'gesture') {
      return `
        <div class="space-y-3 w-full">
          <div class="text-[11px] font-mono text-slate-400">UIGestureRecognizer Sandbox</div>
          <div id="sim-gesture-label" class="p-2.5 rounded-lg bg-sky-50 border border-sky-200 text-sky-900 font-bold text-xs">
            ${s.gestureStatus}
          </div>
          <div id="sim-gesture-pad"
               onclick="window.IOS_SIMULATOR.fireGesture('Screen Tapped (UITapGestureRecognizer)')"
               onmousedown="window.IOS_SIMULATOR.startLongPress()"
               onmouseup="window.IOS_SIMULATOR.endLongPress()"
               class="h-44 rounded-2xl bg-gradient-to-br from-indigo-50 to-sky-100 border-2 border-dashed border-indigo-300 flex flex-col items-center justify-center cursor-pointer select-none p-4">
            <span class="text-sm font-extrabold text-indigo-800">Interactive Gesture Area</span>
            <span class="text-[11px] text-indigo-600 mt-1">Click to Tap • Hold 600ms for Long Press</span>
          </div>
          <div class="grid grid-cols-2 gap-2">
            <button onclick="window.IOS_SIMULATOR.fireGesture('Swiped Successfully (UISwipeGestureRecognizer)')" class="py-1.5 px-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700">Simulate Swipe →</button>
            <button onclick="window.IOS_SIMULATOR.fireGesture('Pinch Zoom Detected (UIPinchGestureRecognizer)')" class="py-1.5 px-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700">Simulate Pinch ↔</button>
          </div>
        </div>
      `;
    }
    return '';
  },

  escapeAttr: function(str) {
    return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  },

  setApp: function(app) { this.state.activeApp = app; this.renderLivePanel(); },
  toggleSafeArea: function(val) { this.state.showSafeArea = val; this.renderLivePanel(); },
  triggerHello: function() { this.state.helloClicked = true; this.renderLivePanel(); },
  resetHello: function() { this.state.helloClicked = false; this.renderLivePanel(); },
  updateWelcomeName: function(val) { this.state.welcomeName = val; },
  toggleSecure: function(val) { this.state.securePassword = val; this.renderLivePanel(); },
  submitName: function() {
    const name = this.state.welcomeName.trim();
    this.state.welcomeOutput = name === '' ? 'Please enter your name' : `Welcome, ${name}!`;
    const out = document.getElementById('sim-welcome-label');
    if (out) out.innerText = this.state.welcomeOutput;
  },
  toggleDarkMode: function() { this.state.darkModeOn = !this.state.darkModeOn; this.renderLivePanel(); },
  updateSlider: function(val) {
    this.state.sliderValue = parseInt(val, 10);
    const el = document.getElementById('sim-slider-label');
    if (el) el.innerText = `Volume: ${this.state.sliderValue}`;
  },
  fireGesture: function(msg) { this.state.gestureStatus = msg; this.renderLivePanel(); },
  _lpTimer: null,
  startLongPress: function() {
    this._lpTimer = setTimeout(() => {
      this.fireGesture('Long Press Detected (UILongPressGestureRecognizer)');
    }, 600);
  },
  endLongPress: function() {
    if (this._lpTimer) { clearTimeout(this._lpTimer); this._lpTimer = null; }
  },
  setDevice: function(dev) { this.state.device = dev; this.renderAutoLayoutPanel(); },
  toggleOrientation: function() {
    this.state.orientation = this.state.orientation === 'portrait' ? 'landscape' : 'portrait';
    this.renderAutoLayoutPanel();
  },
  toggleConstraint: function(key, val) { this.state[key] = val; this.renderAutoLayoutPanel(); },
  updateFrames: function() { this.state.alMisplaced = false; this.renderAutoLayoutPanel(); },
  resetAL: function() {
    this.state.alCenterH = true;
    this.state.alBottom40 = true;
    this.state.alWidth150 = true;
    this.state.alHeight50 = true;
    this.state.alConflictWidth200 = false;
    this.state.alMisplaced = false;
    this.renderAutoLayoutPanel();
  }
};
