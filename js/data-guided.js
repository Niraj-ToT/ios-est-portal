// Guided Topic-by-Topic EST Preparation Modules (Unit 1 -> Unit 2 -> Unit 3)
window.IOS_GUIDED = [
  {
    id: "g1",
    unit: 1,
    title: "Topic 1: Xcode, Storyboard & Interface Builder",
    subtitle: "Start Here — Unit 1 Foundations",
    simpleExplanation: "Think of **Xcode** as your complete car factory workshop: the **Navigator** (left) is your parts shelf showing every file (`ViewController.swift`, `Main.storyboard`, `Assets.xcassets`), the **Editor** (center) is the workbench where you assemble code or drag screens, the **Inspector** (right) is your tuning panel for colors/sizes/connections, and the **Debug Area** (bottom) is the diagnostic screen printing errors and logs. Inside Xcode, **Interface Builder** is the drag-and-drop tool you use to visually design **Storyboard** files (`Main.storyboard` for screens, `LaunchScreen.storyboard` for splash).",
    examAnswer: "**Xcode** is an IDE developed by Apple for creating, testing, debugging, and publishing apps for Apple platforms (iOS, macOS, watchOS). A **Storyboard** (`.storyboard`) visually designs multiple app screens (View Controllers) and connects them via **Segues**, while **Interface Builder** is the built-in drag-and-drop visual editor inside Xcode. The screen marked with an entry arrow (`→`) via *Attributes Inspector → Is Initial View Controller* launches first.",
    codeLabel: "Key Project Files & Core Shortcuts",
    codeSnippet: `// Visual Design vs Logic Rule:
// Main.storyboard       -> Visual screens & Segue navigation
// LaunchScreen.storyboard -> Splash screen on app startup
// ViewController.swift  -> Swift logic controlling a screen
// AppDelegate.swift     -> App-level lifecycle events
// SceneDelegate.swift   -> Window / scene management (iOS 13+)
// Assets.xcassets       -> Images & AppIcons (1x, 2x, 3x)

// Essential Xcode Shortcuts:
// ⌘ + R              -> Build and Run in Simulator
// ⌘ + B              -> Build Only
// ⌘ + .              -> Stop Running
// ⌘ + Shift + K      -> Clean Build Folder
// ⌘ + Option + Enter -> Open Assistant Editor`,
    questions: [
      {
        q: "Which file contains the app's screen logic, and which stores visual screen layouts?",
        options: [
          "AppDelegate.swift stores layouts; Main.storyboard stores logic",
          "ViewController.swift stores logic; Main.storyboard stores visual design",
          "Assets.xcassets stores logic; LaunchScreen.storyboard stores images",
          "SceneDelegate.swift stores outlets; Info.plist stores segues"
        ],
        correctIndex: 1,
        explanation: "ViewController.swift controls screen behavior in Swift code, whereas Main.storyboard contains the visual UI layout and segues."
      },
      {
        q: "How do you configure a screen as the first screen shown when an iOS app launches?",
        options: [
          "Rename it to LaunchScreen.storyboard",
          "Select the View Controller → Attributes Inspector → Check 'Is Initial View Controller'",
          "Press Command + Shift + K",
          "Add viewDidLoad() inside AppDelegate.swift"
        ],
        correctIndex: 1,
        explanation: "Checking 'Is Initial View Controller' in the Attributes Inspector places the entry arrow (→) onto that View Controller."
      },
      {
        q: "What is the Xcode keyboard shortcut to open the Assistant Editor (Storyboard + Swift side-by-side)?",
        options: ["Command + Shift + N", "Command + R", "Command + Option + Enter", "Command + ,"],
        correctIndex: 2,
        explanation: "Command + Option + Enter (⌘⌥↩) opens the Assistant Editor so you can Ctrl+Drag outlets and actions directly into Swift."
      }
    ]
  },
  {
    id: "g2",
    unit: 1,
    title: "Topic 2: IBOutlet, IBAction & Connections Inspector",
    subtitle: "Unit 1 — Connecting UI to Swift Code",
    simpleExplanation: "Imagine a TV and its remote control. An **IBOutlet** is like the wire that lets your Swift code *reach into the screen* and change a label's text or background color (`messageLabel.text = \"Hi\"`). An **IBAction** is the reverse: it's the *button press signal* sent from the screen back to a Swift function whenever the user taps, toggles, or drags a control! You wire them up by holding `Control` and dragging from Storyboard into `ViewController.swift`, and inspect or delete broken wires using the **Connections Inspector** (`⌘⌥6`).",
    examAnswer: "**IBOutlet** creates a connection between a UI element in Storyboard and a Swift property (`@IBOutlet weak var label: UILabel!`) so code can access and modify UI attributes. **IBAction** connects a UI control event to a Swift method (`@IBAction func buttonTapped(_ sender: UIButton)`) that executes when the user interacts. Interface Builder also supports **Delegate** and **DataSource** connections.",
    codeLabel: "IBOutlet & IBAction Pattern",
    codeSnippet: `import UIKit

class ViewController: UIViewController {
    // 1. IBOutlet -> Property to READ or MODIFY UI
    @IBOutlet weak var messageLabel: UILabel!

    override func viewDidLoad() {
        super.viewDidLoad()
        messageLabel.text = "Hello World!"
    }

    // 2. IBAction -> Method triggered by USER INTERACTION
    @IBAction func clickMeTapped(_ sender: UIButton) {
        messageLabel.text = "Button Clicked!"
    }
}`,
    questions: [
      {
        q: "Which statement accurately differentiates IBOutlet from IBAction?",
        options: [
          "IBOutlet is a function; IBAction is a weak property",
          "IBOutlet is a property used to access/modify a UI element; IBAction is a method triggered by user events",
          "IBOutlet only works in SwiftUI; IBAction only works in Objective-C",
          "IBOutlet handles delegates; IBAction handles storyboards"
        ],
        correctIndex: 1,
        explanation: "IBOutlet is declared as a property (weak var) to access UI components, while IBAction is declared as a function (func) to respond to user actions."
      },
      {
        q: "Where do you go in Xcode to remove a broken or renamed outlet connection?",
        options: [
          "Debug Area (bottom panel)",
          "Connections Inspector (⌘ Option 6) → click '✕' next to the outlet",
          "LaunchScreen.storyboard",
          "Xcode Settings (⌘ ,)"
        ],
        correctIndex: 1,
        explanation: "Opening the Connections Inspector (⌘⌥6) displays Referencing Outlets and Referencing Actions where clicking '✕' safely removes stale connections."
      }
    ]
  },
  {
    id: "g3",
    unit: 1,
    title: "Topic 3: UIKit vs SwiftUI (Imperative vs Declarative)",
    subtitle: "Unit 1 — Framework Comparison",
    simpleExplanation: "**UIKit (2008)** is *imperative*—like giving step-by-step driving directions: 'Create a UILabel, set its text, set its font, add it to the parent view, turn off autoresizing masks, and activate center X and Y constraints.' **SwiftUI (2019)** is *declarative*—like ordering at a restaurant: you simply describe *what* you want (`Text(\"Hello John\").font(...)`) and SwiftUI figures out how to draw and update it automatically.",
    examAnswer: "**UIKit** (released 2008, iOS 2+) uses an **imperative** approach where developers specify *how* the UI changes step-by-step using Storyboards or code in Swift/Objective-C. **SwiftUI** (released 2019, iOS 13+) uses a **declarative** Swift-only approach where developers describe *what* the UI should look like.",
    codeLabel: "Imperative UIKit vs Declarative SwiftUI",
    codeSnippet: `// UIKit (Imperative - Step by step)
let nameLabel = UILabel()
nameLabel.text = "Hello John"
nameLabel.font = UIFont.boldSystemFont(ofSize: 24)
view.addSubview(nameLabel)

// SwiftUI (Declarative - Describe the result)
struct ContentView: View {
    var body: some View {
        Text("Hello John")
            .font(.system(size: 24, weight: .bold))
            .foregroundColor(.black)
    }
}`,
    questions: [
      {
        q: "Which framework uses a declarative programming style and requires iOS 13+?",
        options: ["UIKit", "Interface Builder", "SwiftUI", "CoreGraphics"],
        correctIndex: 2,
        explanation: "SwiftUI (introduced in 2019) is Swift-only, declarative, and targets iOS 13+."
      },
      {
        q: "In UIKit, what property must be set to false before adding programmatic NSLayoutConstraints?",
        options: [
          "isSecureTextEntry",
          "translatesAutoresizingMaskIntoConstraints",
          "isUserInteractionEnabled",
          "isInitialViewController"
        ],
        correctIndex: 1,
        explanation: "Setting translatesAutoresizingMaskIntoConstraints = false tells UIKit to obey your Auto Layout constraints instead of old autoresizing rules."
      }
    ]
  },
  {
    id: "g4",
    unit: 2,
    title: "Topic 4: UIKit, MVC Architecture & Safe Area",
    subtitle: "Unit 2 — Architecture & Screen Boundaries",
    simpleExplanation: "Think of **MVC** as a restaurant: the **Model** is the kitchen (stores raw ingredients/data and cooks business logic), the **View** is the dining table (shows menus/labels/buttons to the customer), and the **Controller (`UIViewController`)** is the waiter carrying orders from View (`IBAction`) to Model and bringing food back (`IBOutlet`). And what is **Safe Area**? On modern iPhones, the top has a Notch/Dynamic Island and Status Bar, and the bottom has a swipe Home Indicator. **Safe Area** is the guaranteed clean rectangle inside where nothing gets cut off!",
    examAnswer: "**UIKit** is Apple's framework for building graphical iOS interfaces following the **MVC (Model–View–Controller)** pattern: **Model** handles data/logic, **View** displays UI, and **Controller** connects them. **Safe Area** is the unobstructed visible screen region (`safeAreaLayoutGuide`) preventing UI elements from overlapping the notch, status bar, navigation bar, or home indicator.",
    codeLabel: "Safe Area & MVC Bridge Concept",
    codeSnippet: `// Controller (UIViewController) coordinates Model & View
class ProfileViewController: UIViewController {
    @IBOutlet weak var nameLabel: UILabel! // View
    let userName = "Aarav"                 // Model data

    override func viewDidLoad() {
        super.viewDidLoad()
        nameLabel.text = userName          // Controller updates View
        // Safe Area top anchor ensures label stays below Notch/Status bar
        // nameLabel.topAnchor.constraint(equalTo: view.safeAreaLayoutGuide.topAnchor, constant: 20)
    }
}`,
    questions: [
      {
        q: "In MVC architecture, which component acts as the coordinator connecting Model and View?",
        options: ["Model", "View", "Controller (UIViewController)", "Storyboard"],
        correctIndex: 2,
        explanation: "The Controller (UIViewController) mediates all communication between Model data and View elements."
      },
      {
        q: "Why is Safe Area critical when placing a Login button at the bottom of an iPhone screen?",
        options: [
          "It compiles Swift code faster",
          "It keeps the button visible above the Home Indicator and avoids rounded screen corners",
          "It replaces IBOutlet connections",
          "It automatically converts UIKit to SwiftUI"
        ],
        correctIndex: 1,
        explanation: "Pinning to the bottom Safe Area keeps interactive buttons cleanly above the Home Indicator across all devices."
      }
    ]
  },
  {
    id: "g5",
    unit: 2,
    title: "Topic 5: UIView, View Hierarchy & UIViewController Lifecycle",
    subtitle: "Unit 2 — Screen Management & 5 Lifecycle Hooks",
    simpleExplanation: "Every visible item on an iOS screen—a button, label, image, or text box—is a **`UIView`** (a rectangular box with `backgroundColor`, `frame`, `bounds`, `alpha`, `hidden`). The main screen view acts as the parent holding child subviews in a **View Hierarchy**. A **`UIViewController`** manages that screen through 5 lifecycle stages: first it loads into memory once (`viewDidLoad`), then right before appearing (`viewWillAppear`), once visible (`viewDidAppear`), before leaving (`viewWillDisappear`), and after leaving (`viewDidDisappear`).",
    examAnswer: "**UIView** is the basic rectangular UIKit building block acting as a parent container in the **View Hierarchy**. **UIViewController** manages a single screen, its interactions, navigation, and its 5 lifecycle methods: `viewDidLoad()`, `viewWillAppear()`, `viewDidAppear()`, `viewWillDisappear()`, and `viewDidDisappear()`.",
    codeLabel: "5-Stage UIViewController Lifecycle",
    codeSnippet: `import UIKit

class HomeViewController: UIViewController {
    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = .white // Runs ONCE when loaded in memory
    }
    override func viewWillAppear(_ animated: Bool) {
        super.viewWillAppear(animated) // Right BEFORE screen appears
    }
    override func viewDidAppear(_ animated: Bool) {
        super.viewDidAppear(animated)  // Right AFTER screen appears
    }
    override func viewWillDisappear(_ animated: Bool) {
        super.viewWillDisappear(animated) // Right BEFORE leaving
    }
    override func viewDidDisappear(_ animated: Bool) {
        super.viewDidDisappear(animated)  // Right AFTER leaving
    }
}`,
    questions: [
      {
        q: "Which UIViewController lifecycle method is called once when the view is first loaded into memory and is best for initial UI setup?",
        options: ["viewDidAppear()", "viewWillAppear()", "viewDidLoad()", "viewDidDisappear()"],
        correctIndex: 2,
        explanation: "viewDidLoad() is called once after the view hierarchy is loaded into memory—ideal for initial setup."
      },
      {
        q: "Which UIView property controls transparency (from 0.0 to 1.0)?",
        options: ["frame", "bounds", "alpha", "cornerRadius"],
        correctIndex: 2,
        explanation: "alpha controls view transparency (0.0 = completely transparent, 1.0 = opaque)."
      }
    ]
  },
  {
    id: "g6",
    unit: 2,
    title: "Topic 6: UI Elements, Data Display, UITableView & Assets.xcassets",
    subtitle: "Unit 2 — Static vs Dynamic Data & Images",
    simpleExplanation: "Different kinds of data need different containers: **Text** uses `UILabel`, **User Input** uses `UITextField`, **Images** use `UIImageView` loaded from `Assets.xcassets` (with `1x`, `2x`, `3x` resolution slots—no `.png` extension needed!), **Lists** use `UITableView` powered by `UITableViewDataSource`, and **Grids** use `UICollectionView`. Static data is hardcoded (`\"Welcome User\"`), while dynamic data changes at runtime (`\"Hello \\(name)\"`).",
    examAnswer: "UIKit categorizes UI Elements into **Display** (`UILabel`, `UIImageView`), **Input** (`UIButton`, `UITextField`, `UITextView`), **Selection** (`UISwitch`, `UISlider`, `UISegmentedControl`), and **Data Display** (`UITableView`, `UICollectionView`). Images are stored in **`Assets.xcassets`** in **1x, 2x, 3x** slots and loaded via `UIImage(named:)` without file extensions.",
    codeLabel: "UITableViewDataSource + UIImageView Pattern",
    codeSnippet: `// 1. Load image from Assets.xcassets
imageView.image = UIImage(named: "profileImage")
imageView.contentMode = .scaleAspectFit

// 2. UITableViewDataSource required methods
func tableView(_ tableView: UITableView, numberOfRowsInSection section: Int) -> Int {
    return names.count
}

func tableView(_ tableView: UITableView, cellForRowAt indexPath: IndexPath) -> UITableViewCell {
    let cell = UITableViewCell(style: .default, reuseIdentifier: "cell")
    cell.textLabel?.text = names[indexPath.row]
    return cell
}`,
    questions: [
      {
        q: "Which protocol and two methods must a ViewController implement to populate rows in a UITableView?",
        options: [
          "UIGestureRecognizer: screenTapped and swipeDetected",
          "UITableViewDataSource: numberOfRowsInSection and cellForRowAt",
          "UIViewController: viewWillAppear and viewDidDisappear",
          "UITextFieldDelegate: textFieldShouldReturn"
        ],
        correctIndex: 1,
        explanation: "UITableViewDataSource requires numberOfRowsInSection (row count) and cellForRowAt (cell configuration)."
      },
      {
        q: "Which statement is TRUE when loading an image named 'logo' from Assets.xcassets?",
        options: [
          "You must include .png: UIImage(named: \"logo.png\")",
          "Use exact asset name without extension: UIImage(named: \"logo\")",
          "Only 1x images work on modern iPhones",
          "Assets are stored inside Main.storyboard"
        ],
        correctIndex: 1,
        explanation: "UIImage(named: \"logo\") matches the exact Asset Set name without requiring a file extension, and iOS picks 1x/2x/3x automatically."
      }
    ]
  },
  {
    id: "g7",
    unit: 3,
    title: "Topic 7: UI Controls (UIButton, UISwitch, UISlider & UITextField)",
    subtitle: "Unit 3 — Core Coding Questions",
    simpleExplanation: "Exam programming questions almost always test these 4 controls! Remember their core property each: **UIButton** triggers an `@IBAction` on tap (states: `.normal`, `.highlighted`, `.disabled`, `.selected`); **UISwitch** checks `sender.isOn` (Boolean ON/OFF); **UISlider** reads `sender.value` (a Float between `minimumValue` and `maximumValue`, usually converted with `Int(sender.value)`); and **UITextField** reads `nameTextField.text ?? \"\"` (with `placeholder` and `isSecureTextEntry` for passwords).",
    examAnswer: "UI Controls allow user interaction via `IBAction`: **UIButton** performs actions on tap; **UISwitch** toggles ON/OFF via `isOn`; **UISlider** picks continuous range values via `value`, `minimumValue`, and `maximumValue`; and **UITextField** captures single-line text via `text`, `placeholder`, `isSecureTextEntry`, and `keyboardType`.",
    codeLabel: "Must-Memorize Control Handlers",
    codeSnippet: `// UITextField + UIButton
@IBAction func submitTapped(_ sender: UIButton) {
    let name = nameTextField.text ?? ""
    messageLabel.text = name.isEmpty ? "Please enter your name" : "Welcome, \\(name)!"
}

// UISwitch (Dark Mode)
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

// UISlider (Volume)
@IBAction func sliderValueChanged(_ sender: UISlider) {
    valueLabel.text = "Volume: \\(Int(sender.value))"
}`,
    questions: [
      {
        q: "Which property of UISwitch tells you whether the toggle is currently ON or OFF?",
        options: ["sender.value", "sender.isOn", "sender.isSelected", "sender.text"],
        correctIndex: 1,
        explanation: "UISwitch provides a Boolean property named isOn (true when ON, false when OFF)."
      },
      {
        q: "Which UITextField property hides typed characters with dots for password entry?",
        options: ["placeholder", "keyboardType", "isSecureTextEntry", "numberOfLines"],
        correctIndex: 2,
        explanation: "Setting isSecureTextEntry = true masks characters for password fields."
      }
    ]
  },
  {
    id: "g8",
    unit: 3,
    title: "Topic 8: Gesture Recognizers (All 5 Types & Code)",
    subtitle: "Unit 3 — Touch-Based Interactions",
    simpleExplanation: "Instead of calculating raw finger coordinates when someone touches the screen, UIKit gives you 5 ready-made **Gesture Recognizers**: **Tap** (`UITapGestureRecognizer`), **Swipe** (`UISwipeGestureRecognizer`), **Pinch** (`UIPinchGestureRecognizer` for zoom), **Pan** (`UIPanGestureRecognizer` for drag), and **Long Press** (`UILongPressGestureRecognizer`). Just drag one onto your view in Storyboard and Ctrl+Drag it as an `@IBAction`!",
    examAnswer: "**Gesture Recognizers** are UIKit objects that detect touch interactions: `UITapGestureRecognizer` (tap), `UISwipeGestureRecognizer` (directional swipe), `UIPinchGestureRecognizer` (pinch/zoom), `UIPanGestureRecognizer` (drag), and `UILongPressGestureRecognizer` (press and hold). They improve UX in games, photo galleries, swipe navigation, and drawing apps.",
    codeLabel: "Tap & Swipe Gesture IBActions",
    codeSnippet: `@IBOutlet weak var infoLabel: UILabel!

@IBAction func screenTapped(_ sender: UITapGestureRecognizer) {
    infoLabel.text = "Screen Tapped"
}

@IBAction func swipeDetected(_ sender: UISwipeGestureRecognizer) {
    infoLabel.text = "Swiped Successfully"
}`,
    questions: [
      {
        q: "Which Gesture Recognizer is used to implement pinch-to-zoom in an iOS photo gallery app?",
        options: ["UIPanGestureRecognizer", "UISwipeGestureRecognizer", "UIPinchGestureRecognizer", "UILongPressGestureRecognizer"],
        correctIndex: 2,
        explanation: "UIPinchGestureRecognizer detects two-finger pinch/spread movements used for zooming."
      },
      {
        q: "What must you do in Storyboard after dropping a UITapGestureRecognizer onto a View?",
        options: [
          "Nothing, it runs automatically without code",
          "Connect it to an @IBAction method in ViewController.swift",
          "Set its maximumValue to 100",
          "Delete Main.storyboard"
        ],
        correctIndex: 1,
        explanation: "In Storyboard, a Gesture Recognizer must be connected to its corresponding @IBAction method to execute code."
      }
    ]
  },
  {
    id: "g9",
    unit: 3,
    title: "Topic 9: Auto Layout, Constraints, Colors & Update Frames",
    subtitle: "Unit 3 — Highest Priority 10M Topic",
    simpleExplanation: "Before Auto Layout, buttons placed at fixed `(x, y)` coordinates broke on larger/smaller iPhones or when rotated sideways. **Auto Layout** replaces fixed coordinates with smart **Constraints** (Alignment, Size, Spacing, Relative to Safe Area). Watch Xcode's color clues: **Blue** = everything is perfect; **Orange** = constraints are valid, just misplaced on canvas (click **Update Frames**!); **Red** = broken! Either **Ambiguous Layout** (too few constraints) or **Conflicting Constraints** (impossible contradiction like `Width=100` AND `Width=200`).",
    examAnswer: "**Auto Layout** dynamically adjusts UI element positions and sizes across screen sizes and orientations using **Constraints** (**Alignment**, **Size**, **Spacing**, **Relative**). In Storyboard, **Blue** indicates valid constraints, **Orange** indicates misplaced frames (resolved via **Update Frames**), and **Red** indicates **Ambiguous Layout** (insufficient constraints) or **Conflicting Constraints** (contradictory rules).",
    codeLabel: "Typical Safe Area + Auto Layout Login Button Spec",
    codeSnippet: `// Responsive Login Button Constraint Set:
// 1. Alignment: Center Horizontally in Container
// 2. Size:      Width = 120
// 3. Size:      Height = 50
// 4. Relative:  Bottom Space = 40 from Safe Area

// Diagnostic Cheat Sheet:
// Blue Lines   -> Valid & Satisfied
// Orange Lines -> Misplaced View -> Fix with "Update Frames"
// Red Lines    -> Ambiguous (Missing rule) OR Conflicting (Width=100 & Width=200)`,
    questions: [
      {
        q: "A button has Width = 100 and Width = 200 applied at the same time. What does Xcode show?",
        options: [
          "Blue Lines — Valid Layout",
          "Orange Lines — Use Update Frames",
          "Red Lines — Conflicting Constraints",
          "Green Lines — SwiftUI Mode"
        ],
        correctIndex: 2,
        explanation: "Two contradictory rules that cannot both be true simultaneously cause Conflicting Constraints (shown in Red)."
      },
      {
        q: "What do Orange constraint lines indicate in Storyboard, and how do you fix them?",
        options: [
          "Missing constraints; add Width and Height",
          "Misplaced view (canvas frame differs from constraints); run Resolve Auto Layout Issues → Update Frames",
          "Conflicting constraints; delete Main.storyboard",
          "Broken IBOutlet; open Assets.xcassets"
        ],
        correctIndex: 1,
        explanation: "Orange lines mean the constraints are valid, but the view on Canvas is temporarily out of position—Update Frames snaps it into place."
      }
    ]
  }
];
