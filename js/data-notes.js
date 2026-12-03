// Application Design and Development for iOS (CONT_24ITH-350) — Complete Notes & Blueprint Data
window.IOS_NOTES = {
  blueprint: {
    title: "Application Design & Development for iOS — 60-Mark EST Blueprint",
    courseCode: "CONT_24ITH-350",
    syllabusBreakdown: [
      {
        unit: "Unit 1",
        title: "Introduction to iOS Development",
        topics: "Xcode, Storyboard, Interface Builder, IBOutlet, IBAction, UIKit vs SwiftUI",
        priority: "High",
        badgeClass: "badge-high",
        co: "CO1, CO2, CO3"
      },
      {
        unit: "Unit 2",
        title: "UIKit Framework & UI Elements",
        topics: "UIKit, MVC, Safe Area, UIView, UIViewController Lifecycle, UI Elements, Data Display, Assets.xcassets",
        priority: "Very High",
        badgeClass: "badge-vhigh",
        co: "CO2, CO3, CO4, CO5"
      },
      {
        unit: "Unit 3",
        title: "Controls, Actions, Gestures & Auto Layout",
        topics: "UIButton, UISwitch, UISlider, UITextField, Gesture Recognizers, Auto Layout, Constraints, Ambiguous vs Conflicting",
        priority: "Very High",
        badgeClass: "badge-vhigh",
        co: "CO3, CO4, CO5"
      }
    ],
    courseOutcomes: [
      { code: "CO1", statement: "Understand Xcode IDE, project structure, storyboards, and iOS development tooling." },
      { code: "CO2", statement: "Apply Interface Builder connections (IBOutlet, IBAction) and compare UIKit vs SwiftUI." },
      { code: "CO3", statement: "Apply UIKit components such as UIView, UIViewController, and core UI elements for app creation." },
      { code: "CO4", statement: "Analyze and manage static/dynamic data display using UILabel, UITextField, UIImageView, UITableView, and Safe Area." },
      { code: "CO5", statement: "Create interactive and responsive applications using UI controls, gesture recognizers, and Auto Layout constraints." }
    ],
    examPatterns: [
      {
        name: "Guide Practice Format (16 Questions = 60 Marks)",
        sections: [
          { part: "Section A (Short Answer)", breakdown: "10 × 2 = 20 Marks", focus: "Crisp 2–3 line definitions, Xcode shortcuts, single properties, syntax." },
          { part: "Section B (Descriptive)", breakdown: "4 × 5 = 20 Marks", focus: "MVC diagram, UIViewController lifecycle, IBOutlet vs IBAction, Gesture Recognizers." },
          { part: "Section C (Long / Coding)", breakdown: "2 × 10 = 20 Marks", focus: "Auto Layout + Constraints deep dive, complete Swift programs with UIKit." }
        ]
      },
      {
        name: "CU Standard EST Pattern (12 Compulsory = 60 Marks)",
        sections: [
          { part: "Part A (Short Answer)", breakdown: "5 × 2 = 10 Marks", focus: "Core definitions, 2-column differences (UIKit vs SwiftUI, IBOutlet vs IBAction)." },
          { part: "Part B (Medium Answer)", breakdown: "4 × 5 = 20 Marks", focus: "UIKit architecture, Safe Area, UI Controls (Switch/Slider), Storyboard steps." },
          { part: "Part C (Long / Practical)", breakdown: "3 × 10 = 30 Marks", focus: "Full Swift programs (UITextField, UITableView), Lifecycle + MVC, Auto Layout." }
        ]
      }
    ],
    strategy: [
      {
        section: "2-Mark Questions (Short Answers)",
        targetTime: "2–3 mins per question",
        guidelines: [
          "Start with a crisp, textbook-accurate 1–2 sentence definition.",
          "Include 1 concrete example or exact Swift syntax (e.g., `@IBOutlet weak var label: UILabel!`).",
          "For differences, write a compact 2-column table with at least 2 clear parameters."
        ]
      },
      {
        section: "5-Mark Questions (Descriptive / Short Code)",
        targetTime: "12–15 mins per question",
        guidelines: [
          "Structure: Definition (1M) + Core Features/Types (2M) + Neat Labeled Diagram or Swift Snippet (1.5M) + Key Application/Advantage (0.5M).",
          "For UIViewController lifecycle, list all 5 methods in exact chronological order.",
          "For Gesture Recognizers, name all 5 `UI*GestureRecognizer` classes and show 1 working `@IBAction`."
        ]
      },
      {
        section: "10-Mark Questions (Long Answer + Swift Programs)",
        targetTime: "25–30 mins per question",
        guidelines: [
          "Always write complete compilable Swift classes starting with `import UIKit` and `class ViewController: UIViewController`.",
          "Include `@IBOutlet`, `@IBAction`, `override func viewDidLoad()`, and a brief Storyboard connection note.",
          "Draw clean block diagrams for Xcode Workspace, MVC Architecture, Safe Area, or Auto Layout constraints."
        ]
      }
    ],
    studyOrder: [
      { rank: 1, topic: "Auto Layout and Constraints", tag: "Must Prepare", detail: "Alignment, size, spacing, relative constraints, Blue/Orange/Red lines, Update Frames, Ambiguous vs Conflicting." },
      { rank: 2, topic: "UIViewController and MVC", tag: "Must Prepare", detail: "All 5 lifecycle methods (`viewDidLoad` to `viewDidDisappear`), MVC diagram, View Hierarchy." },
      { rank: 3, topic: "UI Controls and Swift Programs", tag: "Must Prepare", detail: "Write `UIButton`, `UISwitch`, `UISlider`, `UITextField`, and `UITableView` code from memory." },
      { rank: 4, topic: "Gesture Recognizers", tag: "High Yield", detail: "All 5 types (`Tap`, `Swipe`, `Pinch`, `Pan`, `LongPress`) + `UITapGestureRecognizer` & `UISwipeGestureRecognizer` code." },
      { rank: 5, topic: "IBOutlet, IBAction and Storyboard", tag: "High Yield", detail: "Differences, Connection Inspector (`⌘⌥6`), Ctrl+Drag steps, Initial View Controller." },
      { rank: 6, topic: "UIKit, Safe Area and UI Elements", tag: "Foundation", detail: "Definitions, UIKit vs SwiftUI (Imperative vs Declarative), Assets.xcassets (`1x/2x/3x`)." }
    ],
    revisionTable: [
      { term: "Xcode", remember: "Apple's official IDE for iOS/macOS/watchOS" },
      { term: "Storyboard", remember: "Visual screen design & navigation flow (.storyboard)" },
      { term: "Interface Builder", remember: "Drag-and-drop visual UI editor inside Xcode" },
      { term: "IBOutlet", remember: "UI element → Swift property connection (access/modify UI)" },
      { term: "IBAction", remember: "UI event → Swift function connection (handle tap/change)" },
      { term: "UIKit", remember: "Imperative iOS UI framework (2008, Storyboard + Code)" },
      { term: "SwiftUI", remember: "Declarative iOS UI framework (2019, Code only, iOS 13+)" },
      { term: "MVC", remember: "Model (Data), View (UI), Controller (Coordinator)" },
      { term: "UIView", remember: "Base rectangular container for all UI components" },
      { term: "UIViewController", remember: "Manages a single screen, its view, lifecycle & navigation" },
      { term: "Safe Area", remember: "Visible region avoiding notch, status bar & home indicator" },
      { term: "UILabel", remember: "Displays static or dynamic text (`text`, `numberOfLines`)" },
      { term: "UIButton", remember: "Performs action on tap (`.normal`, `.highlighted`, `.disabled`, `.selected`)" },
      { term: "UITextField", remember: "Accepts single-line input (`text`, `placeholder`, `isSecureTextEntry`)" },
      { term: "UIImageView", remember: "Displays images (`UIImage(named:)`, `.scaleAspectFit`)" },
      { term: "UITableView", remember: "Vertical scrollable list (`UITableViewDataSource`)" },
      { term: "UICollectionView", remember: "Grid or customizable multi-column layout" },
      { term: "UISwitch", remember: "Boolean ON/OFF toggle (`sender.isOn`)" },
      { term: "UISlider", remember: "Continuous range selection (`value`, `minimumValue`, `maximumValue`)" },
      { term: "UITapGestureRecognizer", remember: "Detects tap on screen/view" },
      { term: "UISwipeGestureRecognizer", remember: "Detects directional swipe (left, right, up, down)" },
      { term: "UIPinchGestureRecognizer", remember: "Detects pinch/zoom gesture" },
      { term: "UIPanGestureRecognizer", remember: "Detects drag/pan movement" },
      { term: "UILongPressGestureRecognizer", remember: "Detects press-and-hold gesture" },
      { term: "Auto Layout", remember: "Responsive layout system adapting to screen size & rotation" },
      { term: "Constraints", remember: "Position, size, alignment & spacing rules (Blue/Orange/Red)" }
    ],
    coreSyntax: `// 1. IBOutlet (Property)
@IBOutlet weak var myLabel: UILabel!

// 2. IBAction (Event Handler)
@IBAction func buttonTapped(_ sender: UIButton) {
    myLabel.text = "Hello"
}

// 3. ViewController Lifecycle
override func viewDidLoad() {
    super.viewDidLoad()
}

// 4. Safe Optional TextField Read
let name = nameTextField.text ?? ""

// 5. UISwitch State Check
if sender.isOn {
    print("ON")
} else {
    print("OFF")
}

// 6. UISlider Float-to-Int Conversion
let value = Int(sender.value)

// 7. Image from Assets.xcassets
imageView.image = UIImage(named: "profileImage")
imageView.contentMode = .scaleAspectFit`,
    shortcuts: [
      { action: "New File", keys: "⌘ + N" },
      { action: "New Project", keys: "⌘ + Shift + N" },
      { action: "Save File", keys: "⌘ + S" },
      { action: "Build and Run", keys: "⌘ + R" },
      { action: "Build Only", keys: "⌘ + B" },
      { action: "Stop Running", keys: "⌘ + ." },
      { action: "Clean Build Folder", keys: "⌘ + Shift + K" },
      { action: "Open Settings", keys: "⌘ + ," },
      { action: "Open Assistant Editor", keys: "⌘ + Option + Enter" },
      { action: "Object Library (Add UI)", keys: "⌘ + Shift + L" },
      { action: "Connections Inspector", keys: "⌘ + Option + 6" },
      { action: "Run Tests", keys: "⌘ + U" }
    ]
  },

  diagrams: {
    "xcode-workspace": `
<svg viewBox="0 0 720 310" xmlns="http://www.w3.org/2000/svg" class="font-sans">
  <rect x="10" y="10" width="700" height="290" rx="14" fill="#0f172a" stroke="#334155" stroke-width="2"/>
  <!-- Title bar -->
  <rect x="10" y="10" width="700" height="36" rx="14" fill="#1e293b"/>
  <circle cx="32" cy="28" r="6" fill="#ef4444"/>
  <circle cx="52" cy="28" r="6" fill="#f59e0b"/>
  <circle cx="72" cy="28" r="6" fill="#10b981"/>
  <text x="360" y="33" text-anchor="middle" fill="#e2e8f0" font-size="13" font-weight="700">Xcode IDE Workspace — 4 Main Interface Areas</text>
  <!-- Navigator -->
  <rect x="22" y="58" width="155" height="162" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>
  <text x="100" y="82" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="700">1. Navigator (Left)</text>
  <text x="34" y="106" fill="#cbd5e1" font-size="11">▸ AppDelegate.swift</text>
  <text x="34" y="125" fill="#cbd5e1" font-size="11">▸ SceneDelegate.swift</text>
  <text x="34" y="144" fill="#93c5fd" font-size="11" font-weight="700">▸ ViewController.swift</text>
  <text x="34" y="163" fill="#a5b4fc" font-size="11" font-weight="700">▸ Main.storyboard</text>
  <text x="34" y="182" fill="#cbd5e1" font-size="11">▸ LaunchScreen</text>
  <text x="34" y="201" fill="#6ee7b7" font-size="11">▸ Assets.xcassets</text>
  <!-- Editor -->
  <rect x="188" y="58" width="335" height="162" rx="8" fill="#0d1117" stroke="#818cf8" stroke-width="1.5"/>
  <text x="355" y="82" text-anchor="middle" fill="#a5b4fc" font-size="13" font-weight="700">2. Editor / Canvas (Center)</text>
  <text x="206" y="108" fill="#ff7b72" font-size="11" font-family="monospace">import <tspan fill="#79c0ff">UIKit</tspan></text>
  <text x="206" y="128" fill="#ff7b72" font-size="11" font-family="monospace">class <tspan fill="#79c0ff">ViewController</tspan>: UIViewController {</text>
  <text x="222" y="148" fill="#d2a8ff" font-size="11" font-family="monospace">@IBOutlet weak var <tspan fill="#e6edf3">label: UILabel!</tspan></text>
  <text x="222" y="168" fill="#ff7b72" font-size="11" font-family="monospace">override func <tspan fill="#d2a8ff">viewDidLoad</tspan>() { ... }</text>
  <text x="206" y="188" fill="#e6edf3" font-size="11" font-family="monospace">}</text>
  <text x="355" y="208" text-anchor="middle" fill="#64748b" font-size="10">(Assistant Editor ⌘⌥↩ splits Storyboard + Swift)</text>
  <!-- Inspector -->
  <rect x="534" y="58" width="164" height="162" rx="8" fill="#1e293b" stroke="#34d399" stroke-width="1.5"/>
  <text x="616" y="82" text-anchor="middle" fill="#34d399" font-size="13" font-weight="700">3. Inspector (Right)</text>
  <text x="548" y="108" fill="#e2e8f0" font-size="11">• Identity Inspector</text>
  <text x="548" y="129" fill="#e2e8f0" font-size="11">• Attributes Inspector</text>
  <text x="548" y="150" fill="#e2e8f0" font-size="11">• Size Inspector</text>
  <text x="548" y="171" fill="#fde68a" font-size="11" font-weight="600">• Connections (⌘⌥6)</text>
  <text x="548" y="196" fill="#94a3b8" font-size="10">Sets text, font, class, outlets</text>
  <!-- Debug Area -->
  <rect x="22" y="230" width="676" height="58" rx="8" fill="#020617" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="36" y="252" fill="#fbbf24" font-size="12" font-weight="700">4. Debug Area (Bottom)</text>
  <text x="36" y="272" fill="#94a3b8" font-size="11" font-family="monospace">&gt; Console output (print statements), breakpoints, variable values &amp; runtime crash logs</text>
</svg>`,

    "storyboard-flow": `
<svg viewBox="0 0 700 220" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="10" width="680" height="200" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <!-- Initial Arrow -->
  <line x1="35" y1="110" x2="92" y2="110" stroke="#0071e3" stroke-width="3.5"/>
  <polygon points="92,102 108,110 92,118" fill="#0071e3"/>
  <text x="65" y="92" text-anchor="middle" fill="#0071e3" font-size="10" font-weight="700">Initial VC</text>
  <text x="65" y="135" text-anchor="middle" fill="#475569" font-size="9">Entry Arrow</text>
  <!-- Screen 1 -->
  <rect x="112" y="34" width="160" height="150" rx="14" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"/>
  <text x="192" y="56" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="800">Screen 1: Login VC</text>
  <rect x="130" y="70" width="124" height="24" rx="5" fill="#ffffff" stroke="#93c5fd"/>
  <text x="192" y="86" text-anchor="middle" fill="#64748b" font-size="10">UITextField (User)</text>
  <rect x="130" y="102" width="124" height="24" rx="5" fill="#ffffff" stroke="#93c5fd"/>
  <text x="192" y="118" text-anchor="middle" fill="#64748b" font-size="10">UITextField (Pass)</text>
  <rect x="148" y="138" width="88" height="26" rx="6" fill="#2563eb"/>
  <text x="192" y="155" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">Login Button</text>
  <!-- Segue -->
  <line x1="274" y1="110" x2="352" y2="110" stroke="#4f46e5" stroke-width="2.5" stroke-dasharray="6,3"/>
  <polygon points="352,103 366,110 352,117" fill="#4f46e5"/>
  <rect x="284" y="82" width="66" height="20" rx="5" fill="#eef2ff" stroke="#c7d2fe"/>
  <text x="317" y="96" text-anchor="middle" fill="#4338ca" font-size="10" font-weight="700">Segue</text>
  <!-- Screen 2 -->
  <rect x="370" y="34" width="160" height="150" rx="14" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>
  <text x="450" y="56" text-anchor="middle" fill="#065f46" font-size="12" font-weight="800">Screen 2: Home VC</text>
  <rect x="388" y="74" width="124" height="32" rx="6" fill="#ffffff" stroke="#6ee7b7"/>
  <text x="450" y="94" text-anchor="middle" fill="#047857" font-size="10" font-weight="600">Welcome Label</text>
  <rect x="388" y="116" width="124" height="48" rx="6" fill="#ffffff" stroke="#6ee7b7"/>
  <text x="450" y="144" text-anchor="middle" fill="#64748b" font-size="10">Dashboard UI</text>
  <!-- Swift link -->
  <rect x="554" y="48" width="122" height="122" rx="10" fill="#0f172a"/>
  <text x="615" y="74" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">ViewController.swift</text>
  <text x="615" y="98" text-anchor="middle" fill="#e2e8f0" font-size="10">Logic &amp; Behavior</text>
  <text x="615" y="120" text-anchor="middle" fill="#d2a8ff" font-size="10">@IBOutlet</text>
  <text x="615" y="138" text-anchor="middle" fill="#ff7b72" font-size="10">@IBAction</text>
  <text x="615" y="156" text-anchor="middle" fill="#6ee7b7" font-size="9">Identity Inspector</text>
</svg>`,

    "outlet-action": `
<svg viewBox="0 0 700 220" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="10" width="680" height="200" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <!-- Left: Storyboard -->
  <rect x="30" y="28" width="215" height="164" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
  <text x="137" y="50" text-anchor="middle" fill="#334155" font-size="12" font-weight="800">Main.storyboard (Visual UI)</text>
  <rect x="52" y="68" width="170" height="36" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="137" y="90" text-anchor="middle" fill="#1d4ed8" font-size="12" font-weight="700">UILabel ("Hello")</text>
  <rect x="52" y="126" width="170" height="38" rx="8" fill="#eef2ff" stroke="#6366f1" stroke-width="1.5"/>
  <text x="137" y="149" text-anchor="middle" fill="#4338ca" font-size="12" font-weight="700">UIButton ("Click Me")</text>
  <!-- Arrows -->
  <line x1="222" y1="86" x2="342" y2="86" stroke="#059669" stroke-width="2.5"/>
  <polygon points="342,80 356,86 342,92" fill="#059669"/>
  <rect x="248" y="64" width="84" height="18" rx="4" fill="#ecfdf5" stroke="#6ee7b7"/>
  <text x="290" y="77" text-anchor="middle" fill="#047857" font-size="10" font-weight="700">IBOutlet</text>

  <line x1="222" y1="145" x2="342" y2="145" stroke="#d97706" stroke-width="2.5"/>
  <polygon points="342,139 356,145 342,151" fill="#d97706"/>
  <rect x="248" y="123" width="84" height="18" rx="4" fill="#fffbeb" stroke="#fcd34d"/>
  <text x="290" y="136" text-anchor="middle" fill="#b45309" font-size="10" font-weight="700">IBAction</text>

  <!-- Right: Swift Code -->
  <rect x="360" y="28" width="310" height="164" rx="12" fill="#0d1117" stroke="#334155"/>
  <text x="515" y="50" text-anchor="middle" fill="#79c0ff" font-size="12" font-weight="700">ViewController.swift (Code)</text>
  <text x="376" y="80" fill="#d2a8ff" font-size="11" font-family="monospace">@IBOutlet <tspan fill="#ff7b72">weak var</tspan> <tspan fill="#e6edf3">msgLabel: UILabel!</tspan></text>
  <text x="376" y="100" fill="#8b949e" font-size="10" font-family="monospace">// Property to read or change UI</text>
  <text x="376" y="138" fill="#d2a8ff" font-size="11" font-family="monospace">@IBAction <tspan fill="#ff7b72">func</tspan> <tspan fill="#e6edf3">btnTap(_ sender: UIButton) {</tspan></text>
  <text x="392" y="156" fill="#e6edf3" font-size="11" font-family="monospace">msgLabel.text = <tspan fill="#a5d6ff">"Clicked!"</tspan></text>
  <text x="376" y="174" fill="#e6edf3" font-size="11" font-family="monospace">}</text>
</svg>`,

    "mvc-arch": `
<svg viewBox="0 0 700 240" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="10" width="680" height="220" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <!-- Model -->
  <rect x="40" y="45" width="165" height="145" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>
  <text x="122" y="75" text-anchor="middle" fill="#065f46" font-size="15" font-weight="800">MODEL</text>
  <text x="122" y="98" text-anchor="middle" fill="#047857" font-size="11">Data &amp; Business Logic</text>
  <text x="122" y="125" text-anchor="middle" fill="#334155" font-size="10">• User struct, Arrays</text>
  <text x="122" y="143" text-anchor="middle" fill="#334155" font-size="10">• API / Database rules</text>
  <text x="122" y="161" text-anchor="middle" fill="#334155" font-size="10">• Never talks to View</text>
  <!-- Controller -->
  <rect x="267" y="45" width="166" height="145" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"/>
  <text x="350" y="75" text-anchor="middle" fill="#1e3a8a" font-size="15" font-weight="800">CONTROLLER</text>
  <text x="350" y="98" text-anchor="middle" fill="#1d4ed8" font-size="11">UIViewController</text>
  <text x="350" y="125" text-anchor="middle" fill="#334155" font-size="10">• Mediator / Coordinator</text>
  <text x="350" y="143" text-anchor="middle" fill="#334155" font-size="10">• Handles IBAction events</text>
  <text x="350" y="161" text-anchor="middle" fill="#334155" font-size="10">• Updates View via IBOutlet</text>
  <!-- View -->
  <rect x="495" y="45" width="165" height="145" rx="12" fill="#fffbeb" stroke="#f59e0b" stroke-width="2"/>
  <text x="577" y="75" text-anchor="middle" fill="#92400e" font-size="15" font-weight="800">VIEW</text>
  <text x="577" y="98" text-anchor="middle" fill="#b45309" font-size="11">User Interface (UIView)</text>
  <text x="577" y="125" text-anchor="middle" fill="#334155" font-size="10">• UILabel, UIButton</text>
  <text x="577" y="143" text-anchor="middle" fill="#334155" font-size="10">• UITextField, UIImageView</text>
  <text x="577" y="161" text-anchor="middle" fill="#334155" font-size="10">• Storyboard visual layer</text>
  <!-- Arrows M <-> C -->
  <line x1="208" y1="95" x2="262" y2="95" stroke="#059669" stroke-width="2"/>
  <polygon points="260,90 268,95 260,100" fill="#059669"/>
  <text x="236" y="87" text-anchor="middle" fill="#047857" font-size="9" font-weight="700">Notify</text>
  <line x1="265" y1="138" x2="212" y2="138" stroke="#2563eb" stroke-width="2"/>
  <polygon points="214,133 206,138 214,143" fill="#2563eb"/>
  <text x="236" y="153" text-anchor="middle" fill="#1d4ed8" font-size="9" font-weight="700">Update</text>
  <!-- Arrows C <-> V -->
  <line x1="435" y1="95" x2="490" y2="95" stroke="#2563eb" stroke-width="2"/>
  <polygon points="488,90 496,95 488,100" fill="#2563eb"/>
  <text x="464" y="87" text-anchor="middle" fill="#1d4ed8" font-size="9" font-weight="700">Outlet</text>
  <line x1="493" y1="138" x2="440" y2="138" stroke="#d97706" stroke-width="2"/>
  <polygon points="442,133 434,138 442,143" fill="#d97706"/>
  <text x="464" y="153" text-anchor="middle" fill="#b45309" font-size="9" font-weight="700">Action</text>
</svg>`,

    "safe-area": `
<svg viewBox="0 0 680 260" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="10" width="660" height="240" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <!-- iPhone outline -->
  <rect x="80" y="22" width="160" height="216" rx="26" fill="#0f172a" stroke="#334155" stroke-width="3"/>
  <rect x="88" y="30" width="144" height="200" rx="20" fill="#ffffff"/>
  <!-- Top unsafe -->
  <rect x="88" y="30" width="144" height="28" rx="12" fill="#fee2e2"/>
  <rect x="130" y="36" width="60" height="12" rx="6" fill="#0f172a"/>
  <!-- Safe Area -->
  <rect x="93" y="60" width="134" height="145" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" stroke-dasharray="5,3"/>
  <text x="160" y="115" text-anchor="middle" fill="#0369a1" font-size="12" font-weight="800">SAFE AREA</text>
  <text x="160" y="133" text-anchor="middle" fill="#0284c7" font-size="10">safeAreaLayoutGuide</text>
  <rect x="110" y="152" width="100" height="26" rx="6" fill="#0071e3"/>
  <text x="160" y="169" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">Login Button</text>
  <!-- Bottom unsafe -->
  <rect x="88" y="207" width="144" height="23" rx="10" fill="#fee2e2"/>
  <rect x="128" y="217" width="64" height="4" rx="2" fill="#475569"/>
  <!-- Callouts -->
  <line x1="232" y1="44" x2="290" y2="44" stroke="#dc2626" stroke-width="1.5"/>
  <text x="298" y="48" fill="#b91c1c" font-size="11" font-weight="700">Top Unsafe Area (Notch / Dynamic Island / Status Bar)</text>

  <line x1="228" y1="125" x2="290" y2="125" stroke="#0284c7" stroke-width="1.5"/>
  <text x="298" y="122" fill="#0369a1" font-size="12" font-weight="800">Safe Area Region (Top, Bottom, Leading, Trailing)</text>
  <text x="298" y="140" fill="#334155" font-size="11">All UI controls (labels, buttons, fields) stay fully visible.</text>

  <line x1="232" y1="218" x2="290" y2="218" stroke="#dc2626" stroke-width="1.5"/>
  <text x="298" y="222" fill="#b91c1c" font-size="11" font-weight="700">Bottom Unsafe Area (Home Indicator / Tab Bar)</text>
</svg>`,

    "view-hierarchy": `
<svg viewBox="0 0 680 200" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="10" width="660" height="180" rx="12" fill="#ffffff" stroke="#cbd5e1"/>
  <rect x="245" y="24" width="190" height="36" rx="8" fill="#0071e3"/>
  <text x="340" y="47" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">Main UIView (Parent Container)</text>
  <line x1="340" y1="60" x2="340" y2="85" stroke="#64748b" stroke-width="2"/>
  <line x1="95" y1="85" x2="585" y2="85" stroke="#64748b" stroke-width="2"/>
  <line x1="95" y1="85" x2="95" y2="112" stroke="#64748b" stroke-width="2"/>
  <line x1="258" y1="85" x2="258" y2="112" stroke="#64748b" stroke-width="2"/>
  <line x1="422" y1="85" x2="422" y2="112" stroke="#64748b" stroke-width="2"/>
  <line x1="585" y1="85" x2="585" y2="112" stroke="#64748b" stroke-width="2"/>

  <rect x="30" y="112" width="130" height="50" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="95" y="134" text-anchor="middle" fill="#1e40af" font-size="12" font-weight="700">UILabel</text>
  <text x="95" y="150" text-anchor="middle" fill="#475569" font-size="10">Child Subview</text>

  <rect x="193" y="112" width="130" height="50" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
  <text x="258" y="134" text-anchor="middle" fill="#047857" font-size="12" font-weight="700">UIButton</text>
  <text x="258" y="150" text-anchor="middle" fill="#475569" font-size="10">Child Subview</text>

  <rect x="357" y="112" width="130" height="50" rx="8" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="422" y="134" text-anchor="middle" fill="#b45309" font-size="12" font-weight="700">UIImageView</text>
  <text x="422" y="150" text-anchor="middle" fill="#475569" font-size="10">Child Subview</text>

  <rect x="520" y="112" width="130" height="50" rx="8" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="585" y="134" text-anchor="middle" fill="#5b21b6" font-size="12" font-weight="700">UITextField</text>
  <text x="585" y="150" text-anchor="middle" fill="#475569" font-size="10">Child Subview</text>
</svg>`,

    "vc-lifecycle": `
<svg viewBox="0 0 720 155" xmlns="http://www.w3.org/2000/svg">
  <rect x="8" y="8" width="704" height="139" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <!-- Stage 1 -->
  <rect x="20" y="32" width="122" height="86" rx="10" fill="#2563eb"/>
  <text x="81" y="62" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800">1. viewDidLoad()</text>
  <text x="81" y="82" text-anchor="middle" fill="#dbeafe" font-size="9.5">Loaded in memory</text>
  <text x="81" y="96" text-anchor="middle" fill="#dbeafe" font-size="9.5">(Initial setup once)</text>
  <line x1="142" y1="75" x2="158" y2="75" stroke="#475569" stroke-width="2"/>
  <polygon points="156,70 164,75 156,80" fill="#475569"/>
  <!-- Stage 2 -->
  <rect x="164" y="32" width="122" height="86" rx="10" fill="#059669"/>
  <text x="225" y="62" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800">2. viewWillAppear()</text>
  <text x="225" y="82" text-anchor="middle" fill="#d1fae5" font-size="9.5">Just before screen</text>
  <text x="225" y="96" text-anchor="middle" fill="#d1fae5" font-size="9.5">becomes visible</text>
  <line x1="286" y1="75" x2="302" y2="75" stroke="#475569" stroke-width="2"/>
  <polygon points="300,70 308,75 300,80" fill="#475569"/>
  <!-- Stage 3 -->
  <rect x="308" y="32" width="122" height="86" rx="10" fill="#0284c7"/>
  <text x="369" y="62" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800">3. viewDidAppear()</text>
  <text x="369" y="82" text-anchor="middle" fill="#e0f2fe" font-size="9.5">Screen is now</text>
  <text x="369" y="96" text-anchor="middle" fill="#e0f2fe" font-size="9.5">fully visible</text>
  <line x1="430" y1="75" x2="446" y2="75" stroke="#475569" stroke-width="2"/>
  <polygon points="444,70 452,75 444,80" fill="#475569"/>
  <!-- Stage 4 -->
  <rect x="452" y="32" width="122" height="86" rx="10" fill="#d97706"/>
  <text x="513" y="62" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="800">4. viewWillDisappear()</text>
  <text x="513" y="82" text-anchor="middle" fill="#fef3c7" font-size="9.5">About to leave</text>
  <text x="513" y="96" text-anchor="middle" fill="#fef3c7" font-size="9.5">(Save data / stop)</text>
  <line x1="574" y1="75" x2="590" y2="75" stroke="#475569" stroke-width="2"/>
  <polygon points="588,70 596,75 588,80" fill="#475569"/>
  <!-- Stage 5 -->
  <rect x="596" y="32" width="106" height="86" rx="10" fill="#dc2626"/>
  <text x="649" y="62" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="800">5. viewDidDisappear</text>
  <text x="649" y="82" text-anchor="middle" fill="#fee2e2" font-size="9.5">Removed from</text>
  <text x="649" y="96" text-anchor="middle" fill="#fee2e2" font-size="9.5">display hierarchy</text>
</svg>`,

    "autolayout-lines": `
<svg viewBox="0 0 700 205" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="10" width="680" height="185" rx="12" fill="#ffffff" stroke="#cbd5e1"/>
  <!-- Blue -->
  <rect x="28" y="28" width="196" height="148" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
  <text x="126" y="52" text-anchor="middle" fill="#1d4ed8" font-size="13" font-weight="800">BLUE LINES</text>
  <text x="126" y="70" text-anchor="middle" fill="#1e40af" font-size="11" font-weight="600">Valid &amp; Satisfied</text>
  <rect x="66" y="88" width="120" height="44" rx="6" fill="#2563eb"/>
  <text x="126" y="114" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">Width=150, H=50</text>
  <text x="126" y="156" text-anchor="middle" fill="#334155" font-size="10">Exact frame matches rules</text>
  <!-- Orange -->
  <rect x="252" y="28" width="196" height="148" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="2"/>
  <text x="350" y="52" text-anchor="middle" fill="#b45309" font-size="13" font-weight="800">ORANGE LINES</text>
  <text x="350" y="70" text-anchor="middle" fill="#92400e" font-size="11" font-weight="600">Misplaced View</text>
  <rect x="290" y="84" width="110" height="40" rx="6" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4,3"/>
  <rect x="305" y="96" width="110" height="40" rx="6" fill="#f59e0b"/>
  <text x="360" y="120" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">Use Update Frames</text>
  <text x="350" y="156" text-anchor="middle" fill="#334155" font-size="10">Canvas pos ≠ constraints</text>
  <!-- Red -->
  <rect x="476" y="28" width="196" height="148" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
  <text x="574" y="52" text-anchor="middle" fill="#b91c1c" font-size="13" font-weight="800">RED LINES</text>
  <text x="574" y="70" text-anchor="middle" fill="#991b1b" font-size="11" font-weight="600">Missing / Conflicting</text>
  <rect x="514" y="88" width="120" height="44" rx="6" fill="#dc2626"/>
  <text x="574" y="108" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">Width=100 &amp; 200</text>
  <text x="574" y="122" text-anchor="middle" fill="#fee2e2" font-size="9">or Missing Constraint</text>
  <text x="574" y="156" text-anchor="middle" fill="#334155" font-size="10">Ambiguous or Impossible</text>
</svg>`
  },

  units: [
    {
      id: "unit1",
      number: 1,
      title: "Unit 1: Introduction to iOS Development (Xcode, Storyboard, Interface Builder & UIKit vs SwiftUI)",
      priority: "High Priority",
      topics: [
        {
          name: "1.1 What is Xcode? — Features, Workspace Components & File Types",
          content: `
### Definition
**Xcode** is an Integrated Development Environment (IDE) developed by Apple for creating, testing, debugging, and publishing applications for Apple platforms including **iOS, macOS, watchOS, and tvOS**.

### Features of Xcode
- **Code Editor:** Write Swift and Objective-C code with syntax highlighting and autocomplete.
- **Interface Builder:** Design the user interface visually via drag-and-drop.
- **Simulator:** Run and test iOS applications on virtual iPhone/iPad models without needing a physical device.
- **Debugger:** Inspect runtime output, breakpoints, and fix errors.
- **Publishing Tools:** Archive, validate, and submit applications to the App Store.

[[svg:xcode-workspace]]

### Main Components of Xcode Interface
| Component | Location | Function |
|---|---|---|
| **Navigator** | Left Panel | Displays project files, Swift sources, storyboards, and assets. |
| **Editor** | Center Panel | Used to write/edit Swift code or design screens on Canvas. |
| **Inspector** | Right Panel | Displays properties (Attributes, Size, Identity, Connections) of the selected element. |
| **Debug Area** | Bottom Panel | Displays console output (\`print\`) and runtime errors/logs. |

### Important Xcode File Types (Storyboard-Based Project)
| File | Purpose |
|---|---|
| \`AppDelegate.swift\` | Manages application-level lifecycle events (launch, background, foreground). |
| \`SceneDelegate.swift\` | Manages application scenes and windows (iOS 13+). |
| \`ViewController.swift\` | Controls screen behavior and application logic. |
| \`Main.storyboard\` | Contains main app screen layouts and navigation segues. |
| \`LaunchScreen.storyboard\` | Displays the splash/launch screen while the application starts. |
| \`Assets.xcassets\` | Stores images, AppIcon sets, and visual assets across 1x/2x/3x resolutions. |

> **Exam Key Point:** \`ViewController.swift\` contains the **logic**, whereas \`Main.storyboard\` contains the **visual design**.
`
        },
        {
          name: "1.2 Important Xcode Shortcuts & Settings",
          content: `
### High-Frequency Exam & Lab Shortcuts
| Action | macOS Shortcut | Purpose |
|---|---|---|
| **New File** | \`Command + N\` (\`⌘N\`) | Create Swift file, Cocoa Touch Class, or Storyboard |
| **New Project** | \`Command + Shift + N\` (\`⌘⇧N\`) | Start a new iOS App project |
| **Save File** | \`Command + S\` (\`⌘S\`) | Save current file edits |
| **Build and Run** | \`Command + R\` (\`⌘R\`) | Compile and launch app in Simulator |
| **Build Only** | \`Command + B\` (\`⌘B\`) | Compile code without running |
| **Stop Running** | \`Command + .\` (\`⌘.\`) | Terminate running Simulator session |
| **Clean Build Folder** | \`Command + Shift + K\` (\`⌘⇧K\`) | Clear cached build artifacts / fix stale asset errors |
| **Open Settings** | \`Command + ,\` (\`⌘,\`) | Open Xcode Settings (General, Accounts, Themes, Key Bindings) |
| **Open Assistant Editor** | \`Command + Option + Enter\` (\`⌘⌥↩\`) | Show Storyboard + Swift file side-by-side |
| **Object Library** | \`Command + Shift + L\` (\`⌘⇧L\`) | Open UI element library (Label, Button, Switch, etc.) |
| **Connections Inspector** | \`Command + Option + 6\` (\`⌘⌥6\`) | View or remove Outlets, Actions, Delegates & DataSources |

### How to Create Your First Storyboard Project
1. \`Xcode → Create New Project → iOS → App\`.
2. Enter **Product Name**, choose **Interface: Storyboard**, **Language: Swift**.
3. Open \`Main.storyboard\`, press \`⌘⇧L\` to drag a \`UILabel\` and \`UIButton\` onto the canvas.
4. Open Assistant Editor (\`⌘⌥↩\`), hold \`Control\` and drag to \`ViewController.swift\` to create \`@IBOutlet\` and \`@IBAction\`.
5. Press \`⌘R\` to Build & Run in Simulator.
`
        },
        {
          name: "1.3 Storyboard & Initial View Controller",
          content: `
### Definition
A **Storyboard** is a visual interface design file (\`.storyboard\`) in Xcode used to design multiple screens of an iOS application and define navigation flow between them using **Segues**.

[[svg:storyboard-flow]]

### Types of Storyboard Files
1. \`Main.storyboard\` — Contains the main application screens and navigation flow.
2. \`LaunchScreen.storyboard\` — Displays the splash/launch screen while the application starts up.

### Main Parts of a Storyboard
| Part | Function |
|---|---|
| **View Controller** | Represents a single screen in the application. |
| **Initial View Controller** | Marked by an entry arrow (\`→\`); the first screen displayed when the app launches. |
| **Canvas** | Visual workspace where screens are arranged and designed. |
| **Navigator** | Lists storyboard scenes and view hierarchy. |
| **Inspector** | Modifies attributes, size, identity, and connections of UI elements. |

### What is Initial View Controller & How to Set It?
The **Initial View Controller** is the entry-point screen shown immediately when the app launches.
**Steps to set it:**
1. Open \`Main.storyboard\`.
2. Select the target View Controller on the canvas.
3. Open the **Attributes Inspector** in the right panel.
4. Check/enable **Is Initial View Controller** (an arrow appears pointing into that screen).
`
        },
        {
          name: "1.4 Interface Builder & Connection Types",
          content: `
### Definition
**Interface Builder** is the built-in visual editor inside Xcode that allows developers to design iOS application interfaces using drag-and-drop UI components without writing all layout code manually.

### Features of Interface Builder
- Drag and drop UI components from the Object Library (\`⌘⇧L\`).
- Design multiple application screens on Canvas.
- Configure element properties (text, color, font, alignment) via Inspectors.
- Create visual connections between Storyboard UI and Swift code.
- Define screen-to-screen navigation using Segues.
- Apply and preview Auto Layout constraints.

### Connection Types in Interface Builder
| Type | Purpose | Direction |
|---|---|---|
| **IBOutlet** | Access/modify a UI element from Swift code | Storyboard → Swift property |
| **IBAction** | Respond to a user interaction event | Storyboard → Swift function |
| **Delegate** | Assign an object to handle UI events/callbacks (e.g. \`UITextFieldDelegate\`) | Storyboard → Swift class |
| **DataSource** | Provide data rows/items (e.g. \`UITableViewDataSource\`) | Storyboard → Swift class |

### Viewing & Removing Connections
- Click any UI element in Storyboard and open **Connections Inspector** (\`⌘⌥6\`).
- Under **Referencing Outlets** or **Referencing Actions**, click the **✕** button next to a broken or unwanted link to disconnect it cleanly (forgetting to remove renamed connections causes runtime crashes).

### Storyboard vs Interface Builder
| Storyboard | Interface Builder |
|---|---|
| Visual file (\`.storyboard\`) containing screens | Visual editing tool built inside Xcode |
| Stores screen layouts and segue navigation | Provides the Canvas, Inspectors & Object Library |
| Contains View Controllers and scenes | Used to create, edit, and connect layouts |
`
        },
        {
          name: "1.5 IBOutlet and IBAction (Core Topic)",
          content: `
[[svg:outlet-action]]

### IBOutlet
**Definition:** \`IBOutlet\` (Interface Builder Outlet) is a connection between a UI element in Storyboard and a property in Swift code. It allows developers to access and modify UI elements programmatically.

\`\`\`swift
@IBOutlet weak var messageLabel: UILabel!
\`\`\`
- \`@IBOutlet\` — Marks the property as connectable in Interface Builder.
- \`weak\` — Prevents strong reference cycles (retain cycles) since the view hierarchy already holds a strong reference.
- \`var\` — Mutable variable reference.
- \`messageLabel\` — Property identifier used in Swift code.
- \`UILabel!\` — Implicitly unwrapped optional UI element type.

### IBAction
**Definition:** \`IBAction\` (Interface Builder Action) is a method connected to a UI control that executes automatically when a user performs an interaction event (such as tapping a button, toggling a switch, or dragging a slider).

\`\`\`swift
@IBAction func buttonTapped(_ sender: UIButton) {
    messageLabel.text = "Button Clicked!"
}
\`\`\`

### Difference Between IBOutlet and IBAction
| Feature | IBOutlet | IBAction |
|---|---|---|
| **Primary Purpose** | Connects UI element to Swift code | Connects user interaction event to Swift code |
| **Swift Declaration** | Declared as a **property/variable** (\`weak var\`) | Declared as a **function/method** (\`func\`) |
| **Usage** | Read or modify UI properties (text, color, image) | Execute logic when user interacts (tap, toggle, slide) |
| **Example** | \`@IBOutlet weak var label: UILabel!\` | \`@IBAction func submitTapped(_ sender: UIButton)\` |
`
        },
        {
          name: "1.6 UIKit vs SwiftUI (Imperative vs Declarative)",
          content: `
### Comparison Overview
UIKit is Apple's traditional **imperative** UI framework (how the UI changes step-by-step), whereas SwiftUI is Apple's modern **declarative** UI framework (what the UI should look like).

| Feature | UIKit | SwiftUI |
|---|---|---|
| **Released** | 2008 | 2019 |
| **Programming Style** | **Imperative** (step-by-step state mutations) | **Declarative** (describe desired UI state) |
| **UI Design** | Storyboard (Interface Builder) or Programmatic Code | Pure Swift Code only |
| **Language** | Swift or Objective-C | Swift only |
| **Minimum iOS** | iOS 2+ | iOS 13+ |
| **Approach** | Developer manually creates views, adds subviews, and mutates properties | Framework automatically renders & updates views from state |

### Code Comparison: Displaying "Hello John"
**UIKit (Imperative):**
\`\`\`swift
import UIKit

class ViewController: UIViewController {
    let nameLabel = UILabel()

    override func viewDidLoad() {
        super.viewDidLoad()
        nameLabel.text = "Hello John"
        nameLabel.font = UIFont.boldSystemFont(ofSize: 24)
        nameLabel.textColor = .black
        nameLabel.textAlignment = .center
        view.addSubview(nameLabel)

        nameLabel.translatesAutoresizingMaskIntoConstraints = false
        NSLayoutConstraint.activate([
            nameLabel.centerXAnchor.constraint(equalTo: view.centerXAnchor),
            nameLabel.centerYAnchor.constraint(equalTo: view.centerYAnchor)
        ])
    }
}
\`\`\`

**SwiftUI (Declarative):**
\`\`\`swift
import SwiftUI

struct ContentView: View {
    var body: some View {
        Text("Hello John")
            .font(.system(size: 24, weight: .bold))
            .foregroundColor(.black)
    }
}
\`\`\`
`
        }
      ]
    },

    {
      id: "unit2",
      number: 2,
      title: "Unit 2: UIKit Framework, MVC, Safe Area, UIView, UIViewController & UI Elements",
      priority: "Very High Priority",
      topics: [
        {
          name: "2.1 What is UIKit? — Features & Common Classes",
          content: `
### Definition
**UIKit** is an Apple framework for developing graphical, event-driven, and interactive user interfaces for iOS applications using Swift or Objective-C. It serves as the foundation for native UI components, touch handling, navigation, and animations.

### Core Features of UIKit
1. **Ready-Made UI Components:** \`UILabel\`, \`UIButton\`, \`UITextField\`, \`UIImageView\`, \`UITableView\`, \`UICollectionView\`, Navigation Bars, Tab Bars.
2. **Event Handling:** Detects taps, swipes, pinches, pans, and long-press gestures.
3. **Navigation Management:** \`UINavigationController\` (push/pop stack) and \`UITabBarController\`.
4. **Auto Layout Support:** Constraint-based responsive interfaces adapting to portrait/landscape and varying screen sizes.
5. **Animation Support:** Fade, slide, zoom, and screen transition animations.
6. **Storyboard Integration:** Seamless visual editing in Xcode's Interface Builder.

### Common UIKit Classes
| Class | Purpose |
|---|---|
| \`UIView\` | Base rectangular building block for all visible UI components |
| \`UIViewController\` | Manages an application screen, view hierarchy, and lifecycle |
| \`UILabel\` | Displays static or dynamic read-only text |
| \`UIButton\` | Interactive button responding to touch events |
| \`UITextField\` | Accepts single-line editable user input |
| \`UIImageView\` | Renders images from Assets or code |
| \`UITableView\` | Displays scrollable vertical lists |
| \`UICollectionView\` | Displays customizable grid layouts |
`
        },
        {
          name: "2.2 MVC Architecture in UIKit",
          content: `
### Definition
**MVC (Model–View–Controller)** is the primary software architectural pattern used in UIKit to organize iOS application code into three decoupled responsibilities.

[[svg:mvc-arch]]

### Three Components of MVC
1. **Model:** Stores application data, defines data structures, and handles business logic / API or database rules (e.g., User name, email, password). *Never communicates directly with the View.*
2. **View:** Represents the visual UI components displayed to the user (e.g., Login screen containing \`UILabel\`, \`UITextField\`, \`UIButton\`).
3. **Controller (\`UIViewController\`):** Acts as the coordinator between Model and View. Receives user actions via \`@IBAction\`, processes Model updates, and refreshes the View via \`@IBOutlet\`.

### Advantages of MVC
- **Separation of Concerns:** UI layout stays independent from data logic.
- **Easy Maintenance & Debugging:** Isolated layers simplify bug tracking.
- **Code Reusability:** Models and UI views can be reused across screens.
- **Better Organization:** Standardized structure in \`ViewController.swift\`, Models, and \`Main.storyboard\`.
`
        },
        {
          name: "2.3 Safe Area — Importance & Constraints",
          content: `
### Definition
**Safe Area** is the visible portion of an iOS screen where UI elements can be safely placed without overlapping system interface elements such as the **notch / Dynamic Island, status bar, navigation bar, tab bar, rounded corners, or home indicator**.

[[svg:safe-area]]

### Importance of Safe Area
1. **Prevents Content Overlapping:** Keeps top text out from behind the notch/status bar and bottom buttons clear of the home indicator.
2. **Supports All Screen Sizes:** Automatically adapts across iPhone SE, iPhone 15/16, and iPad screens.
3. **Handles Device Rotation:** Adjusts top/side insets in portrait and landscape orientations.
4. **Works with Auto Layout:** Uses \`safeAreaLayoutGuide\` (and \`safeAreaInsets\`) for responsive positioning.
5. **Improves Accessibility & UX:** Ensures every interactive control remains clickable and readable.

### Common Safe Area Constraints
- **Top Constraint** (e.g., 20 pts below Safe Area Top)
- **Bottom Constraint** (e.g., 40 pts above Safe Area Bottom)
- **Leading Constraint** (left margin in LTR languages)
- **Trailing Constraint** (right margin in LTR languages)
`
        },
        {
          name: "2.4 UIView & View Hierarchy",
          content: `
### Definition
**UIView** is the fundamental building block of UIKit representing a rectangular area on screen. Every visual element (\`UILabel\`, \`UIButton\`, \`UITextField\`, \`UIImageView\`) inherits from \`UIView\`.

### Functions of UIView
- Acts as a parent **container** holding child UI elements.
- Organizes screen sections (header, content, footer).
- Supports **Auto Layout** constraints and responsive resizing.
- Handles touch events and gesture recognizers.
- Supports visual customization and Core Animation effects.

### Common UIView Properties
| Property | Purpose |
|---|---|
| \`backgroundColor\` | Sets the view's background color (e.g., \`.white\`, \`.black\`) |
| \`frame\` | Defines position (\`x, y\`) and size (\`width, height\`) in superview coordinates |
| \`bounds\` | Defines the view's internal coordinate system |
| \`alpha\` | Controls transparency (\`0.0\` invisible to \`1.0\` opaque) |
| \`isHidden\` (\`hidden\`) | Shows (\`false\`) or hides (\`true\`) the view |
| \`layer.cornerRadius\` | Rounds the corners of the rectangular view |

### View Hierarchy
The parent–child tree of views on screen. The root \`view\` of a \`UIViewController\` acts as the parent container for its child subviews.

[[svg:view-hierarchy]]
`
        },
        {
          name: "2.5 UIViewController & View Lifecycle (Very High Priority)",
          content: `
### Definition
**UIViewController** is a core UIKit class responsible for managing a single screen of an iOS application, including its root \`view\` hierarchy, lifecycle states, user interactions, and screen navigation (e.g., \`LoginViewController\`, \`HomeViewController\`).

### Key Responsibilities
- Manages the screen's root \`UIView\` (\`self.view\`).
- Bridges Storyboard UI and Swift logic via \`IBOutlet\` and \`IBAction\`.
- Controls the 5-stage **View Lifecycle**.
- Coordinates navigation (Segues, \`UINavigationController\`, modal presentation).

### UIViewController Lifecycle Methods (Must Memorize in Order!)
[[svg:vc-lifecycle]]

| Method | When Called | Common Use |
|---|---|---|
| \`viewDidLoad()\` | Called once when the view is loaded into memory | Initial UI setup, setting labels/images, assigning \`dataSource\` |
| \`viewWillAppear(_ animated:)\` | Called right before the view becomes visible | Refreshing dynamic data, updating UI state |
| \`viewDidAppear(_ animated:)\` | Called right after the view appears on screen | Starting animations, analytics tracking |
| \`viewWillDisappear(_ animated:)\` | Called right before the screen leaves | Saving unsaved form data, pausing timers/audio |
| \`viewDidDisappear(_ animated:)\` | Called after the view is no longer visible | Cleaning up observers or heavy resources |

### Swift Implementation
\`\`\`swift
import UIKit

class HomeViewController: UIViewController {
    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = .white
        print("Home Screen Loaded")
    }

    override func viewWillAppear(_ animated: Bool) {
        super.viewWillAppear(animated)
        print("View will appear")
    }

    override func viewDidAppear(_ animated: Bool) {
        super.viewDidAppear(animated)
        print("View appeared")
    }

    override func viewWillDisappear(_ animated: Bool) {
        super.viewWillDisappear(animated)
        print("View will disappear")
    }

    override func viewDidDisappear(_ animated: Bool) {
        super.viewDidDisappear(animated)
        print("View disappeared")
    }
}
\`\`\`
`
        },
        {
          name: "2.6 UI Elements & 2.7 Displaying Static vs Dynamic Data",
          content: `
### Categories of UI Elements in UIKit
| Category | UI Elements | Primary Role |
|---|---|---|
| **Display (Non-interactive)** | \`UILabel\`, \`UIImageView\` | Show static/dynamic text and images |
| **Input (Interactive)** | \`UIButton\`, \`UITextField\`, \`UITextView\` | Trigger actions, capture single-line or multi-line text |
| **Selection** | \`UISwitch\`, \`UISlider\`, \`UISegmentedControl\` | Toggle boolean states, select continuous ranges or segments |
| **Data Display** | \`UITableView\`, \`UICollectionView\` | Render vertical lists and multi-column grids |

### Mapping Data Types to UI Elements
| Data Type | Best UI Element | Key Swift Property / Protocol |
|---|---|---|
| **Text / Titles** | \`UILabel\` | \`label.text\`, \`numberOfLines\`, \`NSAttributedString\` |
| **Editable User Input** | \`UITextField\` | \`textField.text\`, \`placeholder\`, \`isSecureTextEntry\` |
| **Images / Avatars** | \`UIImageView\` | \`imageView.image = UIImage(named:)\`, \`contentMode\` |
| **Numeric Values** | \`UILabel\` / \`UISlider\` | \`Int(sender.value)\` |
| **Vertical Lists** | \`UITableView\` | \`UITableViewDataSource\` (\`numberOfRowsInSection\`, \`cellForRowAt\`) |
| **Grid / Galleries** | \`UICollectionView\` | \`UICollectionViewDataSource\` |
| **On/Off Status** | \`UISwitch\` | \`sender.isOn\` |

### Static Data vs Dynamic Data
| Static Data | Dynamic Data |
|---|---|
| Hardcoded directly inside the app | Changes dynamically during runtime |
| Remains fixed until app code changes | Updates from user input, API responses, or database |
| Example: \`label.text = "Welcome User"\` | Example: \`label.text = "Hello, \\(userName)!"\` |

### Data Flow Pipeline
\`\`\`
User Input / API / Database  ──▶  UIViewController (Processes Data)  ──▶  UI Elements (IBOutlet)  ──▶  Rendered Screen
\`\`\`
`
        },
        {
          name: "2.8 Assets.xcassets — Managing Images & Resolutions",
          content: `
### Purpose of Assets.xcassets
The **Asset Catalog** (\`Assets.xcassets\`) stores and optimizes images, App Icons, and color sets so iOS automatically picks the best image scale for every screen density.

### Image Resolution Slots
| Slot | Scale | Target Devices |
|---|---|---|
| **1x** | Standard resolution | Older non-Retina screens |
| **2x** | High resolution (Retina) | iPhone SE, iPhone XR/11 |
| **3x** | Very high resolution (Super Retina) | iPhone Pro / Plus / Pro Max models |

### Steps to Add & Display an Image
1. Open your Xcode project and select \`Assets.xcassets\` in the Project Navigator.
2. Click the \`+\` button at the bottom and choose **New Image Set**.
3. Rename the set meaningfully (e.g., \`profileImage\`).
4. Drag image files into the **1x**, **2x**, and **3x** slots.
5. Assign in Storyboard via Attributes Inspector OR in Swift code:

\`\`\`swift
import UIKit

class ViewController: UIViewController {
    @IBOutlet weak var imageView: UIImageView!

    override func viewDidLoad() {
        super.viewDidLoad()
        imageView.image = UIImage(named: "profileImage")
        imageView.contentMode = .scaleAspectFit
    }
}
\`\`\`

> **Exam Tips:** Image name in \`UIImage(named:)\` must match the Asset Set name **exactly** (case-sensitive), and **no file extension** (\`.png\`/\`.jpg\`) is required! Common Asset types include **Single Image Sets** and **AppIcon**.
`
        }
      ]
    },

    {
      id: "unit3",
      number: 3,
      title: "Unit 3: Controls, Actions, Gesture Recognizers & Auto Layout",
      priority: "Very High Priority",
      topics: [
        {
          name: "3.1–3.5 UI Controls: UIButton, UISwitch & UISlider",
          content: `
### Overview of UI Controls
**UI Controls** are interactive UIKit components that allow users to trigger events, toggle settings, and input values. They connect via \`@IBOutlet\` (to read/update appearance) and \`@IBAction\` (to handle events).

### 1. UIButton
Performs a specific action when tapped (e.g., Login, Submit, Next).
- **Button Control States:**
  - \`.normal\` — Default idle state
  - \`.highlighted\` — Finger is currently pressing down
  - \`.disabled\` — Interaction disabled (\`isEnabled = false\`)
  - \`.selected\` — Button toggled into selected state

### 2. UISwitch
Boolean control representing two states: **ON** (\`true\`) and **OFF** (\`false\`) (e.g., Dark Mode, Wi-Fi, Notifications).
- **Key Property:** \`isOn\` (\`Bool\`) — Checked via \`if sender.isOn { ... } else { ... }\`.

### 3. UISlider
Continuous range selection control (e.g., Volume, Brightness, Zoom).
- **Key Properties:**
  - \`value\` — Current \`Float\` value selected by user
  - \`minimumValue\` — Lowest allowed bound (default \`0.0\`)
  - \`maximumValue\` — Highest allowed bound (default \`1.0\` or custom e.g. \`100.0\`)

### Comparison: UIButton vs UISwitch vs UISlider
| Control | Primary Purpose | Event Trigger | Key Property / Usage | Example |
|---|---|---|---|---|
| **UIButton** | Triggers a one-time action | Touch Up Inside (Tap) | \`setTitle(_:for:)\`, States | Submit / Login button |
| **UISwitch** | Toggles between ON / OFF | Value Changed | \`isOn\` (\`Bool\`) | Dark Mode / Wi-Fi |
| **UISlider** | Selects value from range | Value Changed | \`value\`, \`minimumValue\`, \`maximumValue\` | Volume / Brightness |
`
        },
        {
          name: "3.6 UITextField & 3.7 Actions/Outlets Steps",
          content: `
### UITextField
**Definition:** A UIKit input control that accepts **single-line editable text** from the user using the on-screen keyboard (e.g., Username, Email, Password, Search bar).

| Property | Purpose |
|---|---|
| \`text\` | Stores the current string entered by the user (\`String?\`) |
| \`placeholder\` | Displays light hint text before typing begins |
| \`isSecureTextEntry\` | Masks typed characters with dots for passwords (\`true/false\`) |
| \`keyboardType\` | Customizes keyboard layout (e.g., \`.emailAddress\`, \`.numberPad\`) |

### Step-by-Step: Creating IBOutlet & IBAction in Xcode
1. Open \`Main.storyboard\` and drag UI elements from the Object Library (\`⌘⇧L\`).
2. Open **Assistant Editor** using \`Command + Option + Enter\` (\`⌘⌥↩\`).
3. Hold the **Control** key and drag from the Storyboard UI element into \`ViewController.swift\`.
4. Choose Connection type: **Outlet** (for labels/fields/views) or **Action** (for buttons/switches/sliders).
5. Enter a clear camelCase name (e.g. \`nameTextField\`, \`submitTapped\`) and click **Connect**.
`
        },
        {
          name: "3.8 Gesture Recognizers (5-Mark / 10-Mark Favorite)",
          content: `
### Definition
**Gesture Recognizers** (\`UIGestureRecognizer\` subclasses) are UIKit objects that detect and respond to touch-based physical gestures such as tapping, swiping, pinching, dragging, and long-pressing.

### 5 Core Types of Gesture Recognizers
| Gesture | UIKit Class | Detection Behavior | Typical App Use |
|---|---|---|---|
| **Tap** | \`UITapGestureRecognizer\` | Single or multi-tap on a view | Play/pause video, select card |
| **Swipe** | \`UISwipeGestureRecognizer\` | Fast directional swipe (left, right, up, down) | Page navigation, delete swipe |
| **Pinch** | \`UIPinchGestureRecognizer\` | Two-finger pinch in/out | Photo gallery / map zoom |
| **Pan / Drag** | \`UIPanGestureRecognizer\` | Continuous finger drag movement | Drawing apps, dragging widgets |
| **Long Press** | \`UILongPressGestureRecognizer\` | Press and hold for duration | Context menus, drag reorder |

### Implementation Steps & Swift Code
1. Drag a **Tap Gesture Recognizer** (or Swipe Gesture Recognizer) from Object Library onto your \`View\` in Storyboard.
2. Ctrl + Drag from the Gesture Recognizer icon in the Storyboard dock to \`ViewController.swift\` to create an \`@IBAction\`.

\`\`\`swift
@IBAction func screenTapped(_ sender: UITapGestureRecognizer) {
    infoLabel.text = "Screen Tapped"
}

@IBAction func swipeDetected(_ sender: UISwipeGestureRecognizer) {
    swipeLabel.text = "Swiped Successfully"
}
\`\`\`

> **Important Practical Note:** In Storyboard, the Gesture Recognizer must be connected to its corresponding \`@IBAction\`, and on non-interactive views like \`UILabel\`/\`UIImageView\`, ensure \`isUserInteractionEnabled = true\`!
`
        },
        {
          name: "3.9–3.14 Auto Layout, Constraints, Symbols, Ambiguous vs Conflicting & Update Frames",
          content: `
### What is Auto Layout?
**Auto Layout** is UIKit's constraint-based layout engine that automatically calculates the size and position of every UI element dynamically based on rules (**constraints**), adapting seamlessly across screen sizes (iPhone SE, iPhone 15, iPad) and orientations (Portrait & Landscape).

### Why Auto Layout? (Advantages)
- Replaces fragile hardcoded \`frame\` coordinates that broke across different iPhone screen sizes.
- Adapts automatically to **Portrait ↔ Landscape** device rotation.
- Maintains exact alignment and spacing relative to **Safe Area**.
- Reduces manual coordinate calculation code.

### Types of Constraints
| Constraint Type | Purpose | Example |
|---|---|---|
| **Alignment Constraints** | Aligns elements horizontally or vertically | Center Horizontally, Center Vertically, Leading, Trailing |
| **Size Constraints** | Fixes or bounds width and height | \`Button Width = 150\`, \`Button Height = 50\` |
| **Spacing Constraints** | Defines fixed distance between adjacent elements | 16 pt vertical gap between Label and Button |
| **Relative Constraints** | Positions element relative to screen edges, Safe Area, or sibling views | \`Bottom Space = 40\` from Safe Area |

### Safe Area + Auto Layout Example (Login Button)
A responsive Login button typically uses 4 constraints:
1. **Center Horizontally** in Container
2. **Width = 120**
3. **Height = 50**
4. **Bottom Space = 40** from bottom **Safe Area**

### Auto Layout Line Colors in Storyboard
[[svg:autolayout-lines]]

| Line Color | Meaning | Fix Action |
|---|---|---|
| **Blue Lines** | Constraints are complete, consistent, and view frame matches rules | Ready to run! |
| **Orange Lines** | Constraints are valid, but the view on canvas is **misplaced** (frame ≠ constraints) | Click **Resolve Auto Layout Issues → Update Frames** |
| **Red Lines** | **Missing constraints** (Ambiguous Layout) OR **Conflicting constraints** | Add missing constraints or delete contradictory rule |

### Ambiguous Layout vs Conflicting Constraints
| Parameter | Ambiguous Layout | Conflicting Constraints |
|---|---|---|
| **Cause** | **Insufficient constraints** — Auto Layout cannot uniquely determine X, Y, Width, or Height | **Contradictory constraints** — two or more rules cannot both be satisfied simultaneously |
| **Example** | A \`UIButton\` with only \`Top = 20\` (missing X position, width, height) | \`Width = 100\` AND \`Width = 200\` on the same button |

### What is Update Frames?
**Update Frames** is an Xcode Auto Layout command that immediately moves and resizes a misplaced view on the Storyboard Canvas to match its defined constraints.
**Steps:** Select the View → Click **Resolve Auto Layout Issues** (triangle/tie-fighter icon at bottom right of Canvas) → Choose **Update Frames**.
`
        }
      ]
    }
  ]
};
