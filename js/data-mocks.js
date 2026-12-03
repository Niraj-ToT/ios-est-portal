// Application Design and Development for iOS — 60-Mark EST Mock Papers
window.IOS_MOCKS = [
  {
    id: "mock1",
    title: "Mock Paper 1: Practice Mock EST Paper (16 Questions)",
    code: "CONT_24ITH-350 • Guide Practice Format",
    duration: "3 Hours (180 Minutes)",
    totalMarks: 60,
    breakdownLabel: "10 Short (2M) + 4 Desc (5M) + 2 Long (10M)",
    totalQuestions: 16,
    instructions: [
      "All 16 questions match Part 5 of your EST Preparation Guide.",
      "Section A: 10 Short Answer questions of 2 marks each (20 Marks).",
      "Section B: 4 Descriptive questions of 5 marks each (20 Marks).",
      "Section C: 2 Long Answer / Programming questions of 10 marks each (20 Marks).",
      "Use the checkboxes beside each question to track your completion progress (0 / 16)."
    ],
    sections: [
      {
        sectionName: "Section A: Short Answer Questions",
        rule: "Answer all 10 questions (10 × 2 = 20 Marks)",
        questions: [
          {
            qNum: 1, unit: 1, marks: 2,
            text: "Define Xcode.",
            markingScheme: "1 mark for official definition + 1 mark for naming key tools/platforms (iOS/macOS/Editor/Simulator).",
            solution: `**Xcode** is an Integrated Development Environment (IDE) developed by Apple for creating, designing, testing, debugging, and publishing applications for Apple platforms such as iOS, macOS, and watchOS. It integrates a Code Editor, Interface Builder, Simulator, Debugger, and App Store Publishing Tools.`
          },
          {
            qNum: 2, unit: 1, marks: 2,
            text: "What is Storyboard?",
            markingScheme: "1 mark for definition + 1 mark for mentioning Segues or Main.storyboard / LaunchScreen.storyboard.",
            solution: `**Storyboard** is a visual interface design file (\`.storyboard\`) in Xcode used to design multiple screens of an iOS application and connect them through navigation transitions called **Segues**. The two standard files are \`Main.storyboard\` and \`LaunchScreen.storyboard\`.`
          },
          {
            qNum: 3, unit: 1, marks: 2,
            text: "Define IBOutlet.",
            markingScheme: "1 mark for definition + 1 mark for exact Swift declaration syntax.",
            solution: `**IBOutlet** is a connection between a UI element in Storyboard and a property in Swift code, allowing developers to access and modify UI properties programmatically.\n\n\`\`\`swift\n@IBOutlet weak var messageLabel: UILabel!\n\`\`\``
          },
          {
            qNum: 4, unit: 2, marks: 2,
            text: "What is UIKit?",
            markingScheme: "1 mark for definition + 1 mark for mentioning UI components/Swift/Objective-C.",
            solution: `**UIKit** is Apple's foundational framework for building graphical and interactive user interfaces in iOS applications using Swift or Objective-C. It provides ready-made classes like \`UIView\`, \`UIViewController\`, \`UILabel\`, \`UIButton\`, \`UITextField\`, and \`UITableView\`.`
          },
          {
            qNum: 5, unit: 2, marks: 2,
            text: "What is Safe Area?",
            markingScheme: "1 mark for visible region definition + 1 mark for naming avoided system UI (notch, status bar, home indicator).",
            solution: `**Safe Area** is the visible portion of an iOS screen where UI elements can be placed safely without overlapping system interface elements such as the **notch / Dynamic Island, status bar, navigation bar, tab bar, or home indicator**.`
          },
          {
            qNum: 6, unit: 2, marks: 2,
            text: "Define UIViewController.",
            markingScheme: "1 mark for screen-management role + 1 mark for mentioning lifecycle/view hierarchy/navigation.",
            solution: `**UIViewController** is a core UIKit class responsible for managing a single screen of an iOS application, including its root \`UIView\` hierarchy, 5-stage view lifecycle (\`viewDidLoad\`, etc.), user interactions, and navigation.`
          },
          {
            qNum: 7, unit: 3, marks: 2,
            text: "What is UISwitch?",
            markingScheme: "1 mark for ON/OFF toggle definition + 1 mark for citing `isOn` property or example.",
            solution: `**UISwitch** is a boolean UIKit control that represents two states—**ON** and **OFF**—commonly used in settings screens (e.g., Dark Mode or Wi-Fi). Its state is read via \`sender.isOn\`.`
          },
          {
            qNum: 8, unit: 3, marks: 2,
            text: "Define Gesture Recognizer.",
            markingScheme: "1 mark for touch-detection definition + 1 mark for listing examples (Tap, Swipe, Pinch, Pan, Long Press).",
            solution: `A **Gesture Recognizer** (\`UIGestureRecognizer\`) is a UIKit object that detects and interprets touch-based user interactions on a view, such as tapping (\`UITapGestureRecognizer\`), swiping, pinching, dragging (pan), and long-pressing.`
          },
          {
            qNum: 9, unit: 3, marks: 2,
            text: "What is Auto Layout?",
            markingScheme: "1 mark for responsive layout definition + 1 mark for screen size / rotation / constraints.",
            solution: `**Auto Layout** is UIKit's constraint-based responsive layout system that automatically calculates and adjusts the size and position of UI elements according to different screen sizes, device orientations, and layout rules.`
          },
          {
            qNum: 10, unit: 3, marks: 2,
            text: "What are Constraints?",
            markingScheme: "1 mark for rules definition + 1 mark for naming types (alignment, size, spacing, relative).",
            solution: `**Constraints** are layout rules in Auto Layout that define the exact position, size (width/height), alignment, and spacing of UI elements relative to the Safe Area, parent view, or sibling elements.`
          }
        ]
      },
      {
        sectionName: "Section B: Descriptive Questions",
        rule: "Answer all 4 questions (4 × 5 = 20 Marks)",
        questions: [
          {
            qNum: 11, unit: 2, marks: 5,
            text: "Explain MVC architecture with a diagram.",
            markingScheme: "1.5 marks for neat labeled MVC diagram + 2.5 marks for Model, View, Controller explanation + 1 mark for advantages.",
            solution: `
**MVC (Model–View–Controller)** is UIKit's standard software architectural pattern separating data, user interface, and interaction logic.

[[svg:mvc-arch]]

1. **Model:** Manages application data and business logic (e.g., user structs, arrays, API/database logic). Does not directly touch UI views.
2. **View:** Visual interface layer displaying UI components (\`UILabel\`, \`UIButton\`, \`UITextField\`) in Storyboard.
3. **Controller (\`UIViewController\`):** Coordinates Model and View; receives user interactions via \`@IBAction\`, updates Model, and refreshes View via \`@IBOutlet\`.

**Advantages:** Clear separation of concerns, easier maintenance and debugging, reusable components, and cleaner code organization.
`
          },
          {
            qNum: 12, unit: 2, marks: 5,
            text: "Explain UIViewController lifecycle methods.",
            markingScheme: "1 mark for flowchart/order + 3 marks for explaining all 5 lifecycle methods + 1 mark for Swift snippet.",
            solution: `
Every \`UIViewController\` passes through five lifecycle methods controlling screen initialization, appearance, and dismissal:

[[svg:vc-lifecycle]]

1. \`viewDidLoad()\` — Called once when the view loads into memory; used for initial UI setup.
2. \`viewWillAppear(_ animated: Bool)\` — Called right before the view appears; used to refresh data.
3. \`viewDidAppear(_ animated: Bool)\` — Called after the view becomes visible; used for starting animations.
4. \`viewWillDisappear(_ animated: Bool)\` — Called right before the view leaves; used to save unsaved state or stop timers.
5. \`viewDidDisappear(_ animated: Bool)\` — Called after the view disappears; used for cleanup.

\`\`\`swift
override func viewDidLoad() {
    super.viewDidLoad()
    view.backgroundColor = .white
}
\`\`\`
`
          },
          {
            qNum: 13, unit: 1, marks: 5,
            text: "Differentiate between IBOutlet and IBAction with examples.",
            markingScheme: "2 marks for comparison table + 1.5 marks for IBOutlet explanation/syntax + 1.5 marks for IBAction explanation/syntax.",
            solution: `
[[svg:outlet-action]]

| Feature | IBOutlet | IBAction |
|---|---|---|
| **Purpose** | Connects a Storyboard UI element to Swift code | Connects a user event on a control to Swift code |
| **Swift Type** | Declared as a **property** (\`weak var\`) | Declared as a **method/function** (\`func\`) |
| **Use Case** | Read or update UI attributes (text, color, image) | Execute application logic on tap, toggle, or slide |

**Example:**
\`\`\`swift
@IBOutlet weak var messageLabel: UILabel!

@IBAction func buttonTapped(_ sender: UIButton) {
    messageLabel.text = "Button Clicked!"
}
\`\`\`
`
          },
          {
            qNum: 14, unit: 3, marks: 5,
            text: "Explain the different types of Gesture Recognizers.",
            markingScheme: "1 mark for definition + 3 marks for all 5 Gesture Recognizer classes + 1 mark for Swift Tap/Swipe example.",
            solution: `
**Gesture Recognizers** (\`UIGestureRecognizer\`) detect physical touch gestures on UIKit views.

1. \`UITapGestureRecognizer\` — Detects single or multi-taps on a screen/element.
2. \`UISwipeGestureRecognizer\` — Detects directional swipes (left, right, up, down).
3. \`UIPinchGestureRecognizer\` — Detects two-finger pinch-to-zoom gestures.
4. \`UIPanGestureRecognizer\` — Detects continuous finger dragging across the screen.
5. \`UILongPressGestureRecognizer\` — Detects pressing and holding for a duration.

\`\`\`swift
@IBAction func screenTapped(_ sender: UITapGestureRecognizer) {
    infoLabel.text = "Screen Tapped"
}
\`\`\`
`
          }
        ]
      },
      {
        sectionName: "Section C: Long Answer & Programming Questions",
        rule: "Answer both questions (2 × 10 = 20 Marks)",
        questions: [
          {
            qNum: 15, unit: 3, marks: 10,
            text: "Explain Auto Layout, different types of constraints, ambiguous layout and conflicting constraints.",
            markingScheme: "2 marks Auto Layout & need + 3 marks 4 constraint types + 2 marks Blue/Orange/Red lines & Update Frames + 3 marks Ambiguous vs Conflicting comparison.",
            solution: `
### 1. What is Auto Layout & Why Do We Need It?
**Auto Layout** is UIKit's constraint-based layout system that automatically adapts UI positions and sizes across all iPhone/iPad screen dimensions and Portrait/Landscape orientations, eliminating overlapping from hardcoded coordinates.

### 2. Four Types of Constraints
| Constraint Type | Purpose | Example |
|---|---|---|
| **Alignment** | Align horizontally/vertically | Center Horizontally, Center Vertically, Leading/Trailing |
| **Size** | Fix or bound dimensions | \`Width = 150\`, \`Height = 50\` |
| **Spacing** | Gap between sibling views | 16 pt space between label and button |
| **Relative** | Anchor relative to Safe Area or screen | \`Bottom Space = 40\` from Safe Area |

### 3. Storyboard Lines & Update Frames
[[svg:autolayout-lines]]

- **Blue Lines:** Valid & satisfied constraints.
- **Orange Lines:** Misplaced canvas frame → Fix with **Resolve Auto Layout Issues → Update Frames**.
- **Red Lines:** Missing or conflicting constraints.

### 4. Ambiguous Layout vs Conflicting Constraints
| Parameter | Ambiguous Layout | Conflicting Constraints |
|---|---|---|
| **Cause** | Insufficient constraints to compute position/size | Two or more rules contradict each other |
| **Example** | Button missing width, height, or Y constraint | \`Width = 100\` and \`Width = 200\` simultaneously |
`
          },
          {
            qNum: 16, unit: 3, marks: 10,
            text: "Write a Swift program to accept a name using UITextField and display a welcome message using UILabel and UIButton.",
            markingScheme: "2 marks Storyboard setup + 2 marks IBOutlets + 2 marks IBAction + 2 marks input validation/interpolation + 2 marks explanation.",
            solution: `
### Storyboard Setup Steps
1. Drag a \`UITextField\` (placeholder: *"Enter your name"*), a \`UIButton\` (title: *"Submit"*), and a \`UILabel\` onto \`Main.storyboard\`.
2. Open Assistant Editor (\`⌘⌥↩\`) and connect \`nameTextField\` and \`messageLabel\` as \`@IBOutlet\` properties.
3. Connect the button's *Touch Up Inside* event as \`@IBAction func submitButtonTapped(_ sender: UIButton)\`.

### Complete Swift Program
\`\`\`swift
import UIKit

class ViewController: UIViewController {

    @IBOutlet weak var nameTextField: UITextField!
    @IBOutlet weak var messageLabel: UILabel!

    override func viewDidLoad() {
        super.viewDidLoad()
        nameTextField.placeholder = "Enter your name"
    }

    @IBAction func submitButtonTapped(_ sender: UIButton) {
        let name = nameTextField.text ?? ""

        if name.isEmpty {
            messageLabel.text = "Please enter your name"
        } else {
            messageLabel.text = "Welcome, \\(name)!"
        }
    }
}
\`\`\`

### Explanation
- \`nameTextField.text ?? ""\` safely unwraps the optional text property.
- \`if name.isEmpty\` handles blank submissions gracefully.
- \`"Welcome, \\(name)!"\` dynamically interpolates the user's name into \`messageLabel\`.
`
          }
        ]
      }
    ]
  },

  {
    id: "mock2",
    title: "Mock Paper 2: CU EST Standard Pattern (12 Questions)",
    code: "CONT_24ITH-350 • CU 5×2M + 4×5M + 3×10M",
    duration: "3 Hours (180 Minutes)",
    totalMarks: 60,
    breakdownLabel: "5 Short (2M) + 4 Med (5M) + 3 Long (10M)",
    totalQuestions: 12,
    instructions: [
      "Follows the classic Chandigarh University 60-Mark EST structure (12 Compulsory Questions).",
      "Section A: 5 × 2 = 10 Marks | Section B: 4 × 5 = 20 Marks | Section C: 3 × 10 = 30 Marks.",
      "Balanced coverage across Unit 1, Unit 2, and Unit 3."
    ],
    sections: [
      {
        sectionName: "Section A: Short Answer Questions",
        rule: "Answer all 5 questions (5 × 2 = 10 Marks)",
        questions: [
          {
            qNum: 1, unit: 1, marks: 2,
            text: "List any four Xcode project files and state the purpose of each.",
            markingScheme: "0.5 mark per file + purpose (AppDelegate, SceneDelegate, ViewController, Main.storyboard).",
            solution: `1. \`AppDelegate.swift\` — Manages app-level lifecycle events.\n2. \`SceneDelegate.swift\` — Manages window/scene states (iOS 13+).\n3. \`ViewController.swift\` — Contains Swift logic controlling a screen.\n4. \`Main.storyboard\` — Visual UI layout and navigation flow.`
          },
          {
            qNum: 2, unit: 1, marks: 2,
            text: "Write the macOS Xcode shortcuts for: (a) Build & Run, (b) Assistant Editor, (c) Clean Build Folder, (d) Connections Inspector.",
            markingScheme: "0.5 mark for each exact keyboard shortcut.",
            solution: `- **Build & Run:** \`Command + R\` (\`⌘R\`)\n- **Assistant Editor:** \`Command + Option + Enter\` (\`⌘⌥↩\`)\n- **Clean Build Folder:** \`Command + Shift + K\` (\`⌘⇧K\`)\n- **Connections Inspector:** \`Command + Option + 6\` (\`⌘⌥6\`)`
          },
          {
            qNum: 3, unit: 2, marks: 2,
            text: "List the four common properties of UIView and state what each controls.",
            markingScheme: "0.5 mark per property (backgroundColor, frame, alpha, isHidden/cornerRadius).",
            solution: `1. \`backgroundColor\` — Sets the background fill color.\n2. \`frame\` — Defines position and size in superview coordinates.\n3. \`alpha\` — Controls transparency (\`0.0\` to \`1.0\`).\n4. \`isHidden\` — Controls view visibility (\`true\`/\`false\`).`
          },
          {
            qNum: 4, unit: 2, marks: 2,
            text: "Differentiate between 1x, 2x, and 3x image slots in Assets.xcassets.",
            markingScheme: "1 mark for explaining Assets resolution slots + 1 mark for exact 1x/2x/3x scale meanings.",
            solution: `In \`Assets.xcassets\`, **1x** holds standard-resolution assets (non-Retina), **2x** holds high-resolution Retina assets (e.g., iPhone SE/11), and **3x** holds very high-resolution Super Retina assets (e.g., iPhone Pro/Plus models).`
          },
          {
            qNum: 5, unit: 3, marks: 2,
            text: "Name the four control states supported by UIButton.",
            markingScheme: "0.5 mark for each state (.normal, .highlighted, .disabled, .selected).",
            solution: `The four \`UIButton\` control states are: **\`.normal\`** (default), **\`.highlighted\`** (currently pressed), **\`.disabled\`** (non-interactive), and **\`.selected\`** (toggled active).`
          }
        ]
      },
      {
        sectionName: "Section B: Medium Answer Questions",
        rule: "Answer all 4 questions (4 × 5 = 20 Marks)",
        questions: [
          {
            qNum: 6, unit: 1, marks: 5,
            text: "Compare UIKit and SwiftUI with a parameter table and code snippets displaying 'Hello John'.",
            markingScheme: "2.5 marks comparison matrix (5 parameters) + 2.5 marks UIKit vs SwiftUI code snippets.",
            solution: `
| Parameter | UIKit | SwiftUI |
|---|---|---|
| **Released** | 2008 | 2019 |
| **Style** | Imperative | Declarative |
| **UI Design** | Storyboard / Code | Swift Code only |
| **Language** | Swift or Objective-C | Swift only |
| **Min iOS** | iOS 2+ | iOS 13+ |

\`\`\`swift
// UIKit (Imperative)
let nameLabel = UILabel()
nameLabel.text = "Hello John"
view.addSubview(nameLabel)

// SwiftUI (Declarative)
Text("Hello John").font(.system(size: 24, weight: .bold))
\`\`\`
`
          },
          {
            qNum: 7, unit: 2, marks: 5,
            text: "Explain Safe Area in iOS UIKit. Why is it essential across iPhone models, and how are constraints attached to it?",
            markingScheme: "1.5 marks diagram + 2 marks importance + 1.5 marks Top/Bottom/Leading/Trailing constraints.",
            solution: `
[[svg:safe-area]]

**Safe Area** defines the unobstructed display region avoiding the notch, Dynamic Island, status bar, navigation bar, and home indicator.
- **Why Essential:** Prevents clipped headlines and unreachable bottom buttons across iPhone SE, iPhone 15/16, and iPad in both Portrait and Landscape.
- **Constraints:** Elements are pinned to \`safeAreaLayoutGuide\` via Top, Bottom, Leading, and Trailing constraints.
`
          },
          {
            qNum: 8, unit: 2, marks: 5,
            text: "Classify UI Elements in UIKit into Display, Input, Selection, and Data Display categories with examples, and differentiate Static vs Dynamic Data.",
            markingScheme: "3 marks 4 categories + 2 marks Static vs Dynamic comparison.",
            solution: `
| Category | UI Elements | Use Case |
|---|---|---|
| **Display** | \`UILabel\`, \`UIImageView\` | Static titles, profile pictures |
| **Input** | \`UIButton\`, \`UITextField\`, \`UITextView\` | Login tap, username, feedback box |
| **Selection** | \`UISwitch\`, \`UISlider\`, \`UISegmentedControl\` | Dark Mode, Volume, Tabs |
| **Data Display** | \`UITableView\`, \`UICollectionView\` | Contacts list, Photo grid |

- **Static Data:** Hardcoded text (\`"Welcome User"\`) that stays constant.
- **Dynamic Data:** Updates at runtime from user input, database, or API (\`"Hello, \\(name)"\`).
`
          },
          {
            qNum: 9, unit: 3, marks: 5,
            text: "Compare UIButton, UISwitch, and UISlider. Write a Swift IBAction for UISlider that converts the Float value to an Integer label.",
            markingScheme: "2.5 marks comparison table + 2.5 marks Swift slider code.",
            solution: `
| Control | Purpose | Key Property | Example |
|---|---|---|---|
| \`UIButton\` | Triggers action on tap | Control states | Submit button |
| \`UISwitch\` | Toggles ON/OFF | \`isOn\` (\`Bool\`) | Wi-Fi switch |
| \`UISlider\` | Continuous value selection | \`value\`, \`minimumValue\`, \`maximumValue\` | Volume slider |

\`\`\`swift
@IBOutlet weak var valueLabel: UILabel!

@IBAction func sliderMoved(_ sender: UISlider) {
    let currentValue = Int(sender.value)
    valueLabel.text = "Value: \\(currentValue)"
}
\`\`\`
`
          }
        ]
      },
      {
        sectionName: "Section C: Long Answer Questions",
        rule: "Answer all 3 questions (3 × 10 = 30 Marks)",
        questions: [
          {
            qNum: 10, unit: 1, marks: 10,
            text: "Explain Xcode, Storyboard, Interface Builder, and the complete steps to create IBOutlet & IBAction connections with a working Hello World Swift program.",
            markingScheme: "3 marks Xcode & Storyboard + 3 marks IB & Ctrl+Drag connection steps + 4 marks Hello World Swift program.",
            solution: `
### 1. Xcode & Storyboard
Xcode provides Navigator, Editor, Inspector, and Debug Area. \`Main.storyboard\` manages multiple screens and Segues, with one screen designated as **Initial View Controller**.

### 2. Interface Builder & Connections
Interface Builder provides drag-and-drop components (\`⌘⇧L\`).
**Steps to Connect:** Open Assistant Editor (\`⌘⌥↩\`) → Hold \`Control\` + Drag UI element to \`ViewController.swift\` → Select **Outlet** or **Action** → Name & Connect. (Inspect/remove via \`⌘⌥6\`).

### 3. Complete Hello World Swift Program
\`\`\`swift
import UIKit

class ViewController: UIViewController {
    @IBOutlet weak var messageLabel: UILabel!

    override func viewDidLoad() {
        super.viewDidLoad()
        messageLabel.text = "Hello World!"
    }

    @IBAction func clickMeTapped(_ sender: UIButton) {
        messageLabel.text = "Button Clicked!"
    }
}
\`\`\`
`
          },
          {
            qNum: 11, unit: 2, marks: 10,
            text: "Explain UIView, View Hierarchy, UIViewController lifecycle, and write a complete UITableView program displaying an array of 4 names.",
            markingScheme: "3 marks UIView & Hierarchy + 3 marks 5 lifecycle methods + 4 marks complete UITableViewDataSource Swift program.",
            solution: `
### 1. UIView & View Hierarchy
[[svg:view-hierarchy]]

### 2. UIViewController Lifecycle
\`viewDidLoad()\` → \`viewWillAppear()\` → \`viewDidAppear()\` → \`viewWillDisappear()\` → \`viewDidDisappear()\`.

### 3. Complete UITableView Program
\`\`\`swift
import UIKit

class ViewController: UIViewController, UITableViewDataSource {
    @IBOutlet weak var tableView: UITableView!
    let names = ["Alice", "Bob", "Charlie", "David"]

    override func viewDidLoad() {
        super.viewDidLoad()
        tableView.dataSource = self
    }

    func tableView(_ tableView: UITableView, numberOfRowsInSection section: Int) -> Int {
        return names.count
    }

    func tableView(_ tableView: UITableView, cellForRowAt indexPath: IndexPath) -> UITableViewCell {
        let cell = UITableViewCell(style: .default, reuseIdentifier: "cell")
        cell.textLabel?.text = names[indexPath.row]
        return cell
    }
}
\`\`\`
`
          },
          {
            qNum: 12, unit: 3, marks: 10,
            text: "Write a Dark Mode UISwitch program and explain Auto Layout Storyboard line colors (Red, Orange, Blue), Update Frames, and Ambiguous vs Conflicting constraints.",
            markingScheme: "5 marks complete UISwitch Dark Mode program + 5 marks Auto Layout colors, Update Frames & Ambiguous vs Conflicting.",
            solution: `
### Part A: Dark Mode UISwitch Swift Program
\`\`\`swift
import UIKit

class ViewController: UIViewController {
    @IBOutlet weak var statusLabel: UILabel!

    @IBAction func switchChanged(_ sender: UISwitch) {
        if sender.isOn {
            statusLabel.text = "Dark Mode ON"
            view.backgroundColor = .black
            statusLabel.textColor = .white
        } else {
            statusLabel.text = "Dark Mode OFF"
            view.backgroundColor = .white
            statusLabel.textColor = .black
        }
    }
}
\`\`\`

### Part B: Auto Layout Diagnostics
- **Blue Lines:** Properly constrained and positioned.
- **Orange Lines:** Misplaced frame on canvas → Resolved by **Resolve Auto Layout Issues → Update Frames**.
- **Red Lines:** Missing (**Ambiguous Layout**) or contradictory (**Conflicting Constraints**, e.g. \`Width = 100\` & \`Width = 200\`).
`
          }
        ]
      }
    ]
  },

  {
    id: "mock3",
    title: "Mock Paper 3: Swift Coding & Practical Mastery (12 Questions)",
    code: "CONT_24ITH-350 • Coding Focus EST",
    duration: "3 Hours (180 Minutes)",
    totalMarks: 60,
    breakdownLabel: "5 Short (2M) + 4 Med (5M) + 3 Long (10M)",
    totalQuestions: 12,
    instructions: [
      "Designed specifically to test writing complete UIKit Swift programs without reference notes.",
      "Covers Assets.xcassets, UITextField, UISwitch, UISlider, UITableView, Gesture Recognizers, and Auto Layout."
    ],
    sections: [
      {
        sectionName: "Section A: Short Answer Questions",
        rule: "Answer all 5 questions (5 × 2 = 10 Marks)",
        questions: [
          {
            qNum: 1, unit: 1, marks: 2,
            text: "Differentiate between Storyboard and Interface Builder.",
            markingScheme: "1 mark per side of comparison (file vs editing tool).",
            solution: `**Storyboard** is the visual \`.storyboard\` file storing screens and segue transitions, whereas **Interface Builder** is the built-in drag-and-drop visual editor tool inside Xcode used to design Storyboards.`
          },
          {
            qNum: 2, unit: 2, marks: 2,
            text: "How do you load an image named 'logo' from Assets.xcassets into a UIImageView while preserving its aspect ratio?",
            markingScheme: "1 mark for UIImage(named:) + 1 mark for contentMode = .scaleAspectFit.",
            solution: `\`\`\`swift\nimageView.image = UIImage(named: "logo")\nimageView.contentMode = .scaleAspectFit\n\`\`\``
          },
          {
            qNum: 3, unit: 3, marks: 2,
            text: "List any four properties of UITextField and their purpose.",
            markingScheme: "0.5 mark per property (text, placeholder, isSecureTextEntry, keyboardType).",
            solution: `1. \`text\` — Holds entered string.\n2. \`placeholder\` — Displays hint text.\n3. \`isSecureTextEntry\` — Masks password characters.\n4. \`keyboardType\` — Sets keyboard style (e.g., \`.emailAddress\`).`
          },
          {
            qNum: 4, unit: 3, marks: 2,
            text: "What does 'Update Frames' do in Xcode Auto Layout?",
            markingScheme: "1 mark definition + 1 mark Orange lines/Resolve Auto Layout Issues.",
            solution: `**Update Frames** moves and resizes misplaced views (indicated by **Orange lines**) on the Storyboard canvas so their visual frames match their defined Auto Layout constraints.`
          },
          {
            qNum: 5, unit: 2, marks: 2,
            text: "In MVC, which component acts as the bridge between Model and View, and what two mechanisms does it use?",
            markingScheme: "1 mark UIViewController + 1 mark IBOutlet and IBAction.",
            solution: `The **Controller (\`UIViewController\`)** acts as the bridge between Model and View, using **\`@IBOutlet\`** to update the View and **\`@IBAction\`** to receive user interactions.`
          }
        ]
      },
      {
        sectionName: "Section B: Medium Answer Questions",
        rule: "Answer all 4 questions (4 × 5 = 20 Marks)",
        questions: [
          {
            qNum: 6, unit: 2, marks: 5,
            text: "List the step-by-step workflow to add an image in Assets.xcassets and display it in a UIViewController.",
            markingScheme: "3 marks for Xcode Assets steps + 2 marks for Swift code.",
            solution: `1. Open \`Assets.xcassets\` in Navigator.\n2. Click \`+\` → **New Image Set** and name it \`profileImage\`.\n3. Drag images into **1x**, **2x**, **3x** slots.\n4. In \`ViewController.swift\`:\n\`\`\`swift\n@IBOutlet weak var imageView: UIImageView!\noverride func viewDidLoad() {\n    super.viewDidLoad()\n    imageView.image = UIImage(named: "profileImage")\n    imageView.contentMode = .scaleAspectFit\n}\n\`\`\``
          },
          {
            qNum: 7, unit: 3, marks: 5,
            text: "Write a Swift program using UITapGestureRecognizer and UISwipeGestureRecognizer to update a UILabel when tapped or swiped.",
            markingScheme: "2 marks Storyboard connection note + 3 marks Swift code with both @IBActions.",
            solution: `\`\`\`swift
import UIKit

class ViewController: UIViewController {
    @IBOutlet weak var infoLabel: UILabel!

    @IBAction func screenTapped(_ sender: UITapGestureRecognizer) {
        infoLabel.text = "Screen Tapped"
    }

    @IBAction func swipeDetected(_ sender: UISwipeGestureRecognizer) {
        infoLabel.text = "Swiped Successfully"
    }
}
\`\`\`
*(Drag both Gesture Recognizers onto the View in Storyboard and Ctrl+Drag to connect actions.)*`
          },
          {
            qNum: 8, unit: 1, marks: 5,
            text: "How do you inspect and remove broken IBOutlet/IBAction connections in Xcode Interface Builder?",
            markingScheme: "2 marks Connections Inspector (⌘⌥6) + 2 marks removal steps + 1 mark Delegate/DataSource mention.",
            solution: `1. Select the UI element on Storyboard Canvas.\n2. Open **Connections Inspector** using \`Command + Option + 6\` (\`⌘⌥6\`).\n3. View **Outlets**, **Referencing Outlets**, **Referencing Actions**, **Delegate**, and **DataSource**.\n4. Click the **✕** button next to any stale or renamed outlet/action to break the link safely before rebuilding.`
          },
          {
            qNum: 9, unit: 3, marks: 5,
            text: "Design Auto Layout constraints for a centered Login Button fixed at 120×50 size positioned 40 points above the bottom Safe Area.",
            markingScheme: "1 mark each for all 4 constraints + 1 mark explaining Safe Area adaptation.",
            solution: `1. **Alignment Constraint:** Center Horizontally in Container.\n2. **Size Constraint (Width):** \`Width = 120\`.\n3. **Size Constraint (Height):** \`Height = 50\`.\n4. **Relative Constraint:** \`Bottom Space = 40\` to **Safe Area**.\n\nThis guarantees the button stays horizontally centered and comfortably above the Home Indicator across all iPhone sizes and orientations.`
          }
        ]
      },
      {
        sectionName: "Section C: Long Answer Questions",
        rule: "Answer all 3 questions (3 × 10 = 30 Marks)",
        questions: [
          {
            qNum: 10, unit: 3, marks: 10,
            text: "Write a complete Swift app screen combining UITextField (username), UISwitch (Dark Mode), UISlider (font/volume), and UIButton (Submit) to update a UILabel.",
            markingScheme: "2 marks outlets + 2 marks UITextField submit + 2 marks UISwitch Dark Mode + 2 marks UISlider + 2 marks explanations.",
            solution: `\`\`\`swift
import UIKit

class ViewController: UIViewController {
    @IBOutlet weak var nameTextField: UITextField!
    @IBOutlet weak var statusLabel: UILabel!
    @IBOutlet weak var volumeLabel: UILabel!

    override func viewDidLoad() {
        super.viewDidLoad()
        nameTextField.placeholder = "Enter your name"
    }

    @IBAction func submitTapped(_ sender: UIButton) {
        let name = nameTextField.text ?? ""
        statusLabel.text = name.isEmpty ? "Please enter your name" : "Welcome, \\(name)!"
    }

    @IBAction func darkModeToggled(_ sender: UISwitch) {
        if sender.isOn {
            view.backgroundColor = .black
            statusLabel.textColor = .white
            volumeLabel.textColor = .white
        } else {
            view.backgroundColor = .white
            statusLabel.textColor = .black
            volumeLabel.textColor = .black
        }
    }

    @IBAction func sliderChanged(_ sender: UISlider) {
        volumeLabel.text = "Volume: \\(Int(sender.value))"
    }
}
\`\`\``
          },
          {
            qNum: 11, unit: 2, marks: 10,
            text: "Explain UIKit Architecture, MVC, and write a complete UITableViewController/ViewController program displaying a list of products using UITableViewDataSource.",
            markingScheme: "4 marks UIKit + MVC + 6 marks UITableView program & method explanations.",
            solution: `### 1. UIKit & MVC Overview
[[svg:mvc-arch]]

### 2. UITableView Data Source Program
\`\`\`swift
import UIKit

class ViewController: UIViewController, UITableViewDataSource {
    @IBOutlet weak var tableView: UITableView!
    let items = ["Apple", "Banana", "Mango", "Orange"]

    override func viewDidLoad() {
        super.viewDidLoad()
        tableView.dataSource = self
    }

    func tableView(_ tableView: UITableView, numberOfRowsInSection section: Int) -> Int {
        return items.count
    }

    func tableView(_ tableView: UITableView, cellForRowAt indexPath: IndexPath) -> UITableViewCell {
        let cell = UITableViewCell(style: .default, reuseIdentifier: "cell")
        cell.textLabel?.text = items[indexPath.row]
        return cell
    }
}
\`\`\`
`
          },
          {
            qNum: 12, unit: 1, marks: 10,
            text: "Explain Imperative UIKit vs Declarative SwiftUI with complete programs for both frameworks, and discuss when each is used.",
            markingScheme: "4 marks comparison table + 3 marks programmatic UIKit code + 3 marks SwiftUI code.",
            solution: `### 1. Imperative vs Declarative
- **UIKit (2008):** Imperative — you instantiate views, mutate attributes, add subviews, and activate \`NSLayoutConstraint\` manually. Supports iOS 2+, Storyboard & Code.
- **SwiftUI (2019):** Declarative — you declare what the UI looks like in \`body: some View\`. Requires Swift only and iOS 13+.

### 2. Complete Programs
\`\`\`swift
// UIKit (Imperative)
import UIKit

class ViewController: UIViewController {
    let nameLabel = UILabel()
    override func viewDidLoad() {
        super.viewDidLoad()
        nameLabel.text = "Hello John"
        nameLabel.font = UIFont.boldSystemFont(ofSize: 24)
        nameLabel.textAlignment = .center
        view.addSubview(nameLabel)
        nameLabel.translatesAutoresizingMaskIntoConstraints = false
        NSLayoutConstraint.activate([
            nameLabel.centerXAnchor.constraint(equalTo: view.centerXAnchor),
            nameLabel.centerYAnchor.constraint(equalTo: view.centerYAnchor)
        ])
    }
}

// SwiftUI (Declarative)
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
      }
    ]
  }
];
