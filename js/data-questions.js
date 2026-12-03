// Application Design and Development for iOS — Complete Exam Q&A Bank (2M, 5M, 10M)
window.IOS_QUESTIONS = {
  shortAnswers: [
    {
      id: "sa1",
      unit: 1,
      question: "What is Xcode?",
      answer: `**Xcode** is an Integrated Development Environment (IDE) developed by Apple that provides tools for writing, visually designing, testing, debugging, and publishing applications for Apple platforms such as iOS, macOS, and watchOS. Its four primary interface panels are **Navigator**, **Editor**, **Inspector**, and **Debug Area**.`
    },
    {
      id: "sa2",
      unit: 1,
      question: "What is Storyboard?",
      answer: `**Storyboard** is a visual interface design file (\`.storyboard\`) in Xcode used to design multiple application screens (View Controllers) and connect them through navigation transitions called **Segues**. The two default files are \`Main.storyboard\` and \`LaunchScreen.storyboard\`.`
    },
    {
      id: "sa3",
      unit: 1,
      question: "What is Interface Builder?",
      answer: `**Interface Builder** is the built-in visual UI editor inside Xcode that allows developers to design application screens using drag-and-drop UI components from the Object Library (\`⌘⇧L\`), configure properties in Inspectors, apply Auto Layout constraints, and create \`IBOutlet\`/\`IBAction\` connections without writing all layout code manually.`
    },
    {
      id: "sa4",
      unit: 1,
      question: "What is IBOutlet?",
      answer: `**IBOutlet** is a connection between a visual UI element in Storyboard and a property in Swift code that allows developers to access and modify UI properties (such as text, color, or image) programmatically.\n\n**Syntax:**\n\`\`\`swift\n@IBOutlet weak var messageLabel: UILabel!\n\`\`\``
    },
    {
      id: "sa5",
      unit: 1,
      question: "What is IBAction?",
      answer: `**IBAction** is a method connected to an interactive UI control in Storyboard that executes automatically when the user performs an interaction event such as tapping a button, toggling a switch, or moving a slider.\n\n**Syntax:**\n\`\`\`swift\n@IBAction func buttonTapped(_ sender: UIButton) {\n    messageLabel.text = "Clicked!"\n}\n\`\`\``
    },
    {
      id: "sa6",
      unit: 2,
      question: "What is UIKit?",
      answer: `**UIKit** is Apple's foundational UI framework (introduced in 2008) used to build graphical, event-driven, and interactive user interfaces for iOS applications using Swift or Objective-C. It provides ready-made controls (\`UILabel\`, \`UIButton\`, \`UITextField\`, \`UITableView\`), event handling, navigation management, and Auto Layout.`
    },
    {
      id: "sa7",
      unit: 2,
      question: "What is UIView?",
      answer: `**UIView** is the basic rectangular building block in UIKit used to display content, serve as a parent container for child UI elements (View Hierarchy), handle touch events, and manage layouts and animations. Key properties include \`backgroundColor\`, \`frame\`, \`bounds\`, \`alpha\`, and \`isHidden\`.`
    },
    {
      id: "sa8",
      unit: 2,
      question: "What is UIViewController?",
      answer: `**UIViewController** is a core UIKit class responsible for managing a single application screen, controlling its root \`UIView\` hierarchy, handling user interactions, managing the 5-stage view lifecycle (\`viewDidLoad\`, etc.), and coordinating navigation between screens.`
    },
    {
      id: "sa9",
      unit: 2,
      question: "What is Safe Area?",
      answer: `**Safe Area** is the unobstructed visible portion of an iOS screen where UI elements can be safely placed without overlapping system interface elements such as the **device notch / Dynamic Island, status bar, navigation bar, tab bar, or home indicator**.`
    },
    {
      id: "sa10",
      unit: 3,
      question: "What is Auto Layout?",
      answer: `**Auto Layout** is a constraint-based responsive layout system in UIKit that automatically calculates and adjusts the position and size of UI elements according to screen dimensions, device orientations (Portrait/Landscape), and defined layout rules.`
    },
    {
      id: "sa11",
      unit: 3,
      question: "What is UISlider?",
      answer: `**UISlider** is a UIKit control that allows users to select a continuous numeric value from a defined range by dragging a thumb along a track (e.g., volume or brightness control). Its key properties are \`value\`, \`minimumValue\`, and \`maximumValue\`.`
    },
    {
      id: "sa12",
      unit: 3,
      question: "What is UISwitch?",
      answer: `**UISwitch** is a binary boolean UIKit control that lets users toggle between **ON** (\`true\`) and **OFF** (\`false\`) states, commonly used in settings screens (e.g., Dark Mode or Wi-Fi toggle). Its current state is checked via the \`isOn\` property.`
    },
    {
      id: "sa13",
      unit: 3,
      question: "What is UITextField?",
      answer: `**UITextField** is a UIKit input component used to accept and edit a **single line** of text input from the user via keyboard (e.g., username, email, or password). Key properties include \`text\`, \`placeholder\`, \`isSecureTextEntry\`, and \`keyboardType\`.`
    },
    {
      id: "sa14",
      unit: 3,
      question: "What is a Gesture Recognizer?",
      answer: `A **Gesture Recognizer** (\`UIGestureRecognizer\`) is a UIKit object attached to a view that detects and responds to touch-based user interactions such as tapping (\`UITapGestureRecognizer\`), swiping (\`UISwipeGestureRecognizer\`), pinching, dragging (pan), and long-pressing.`
    },
    {
      id: "sa15",
      unit: 3,
      question: "What are Constraints in Auto Layout?",
      answer: `**Constraints** are mathematical layout rules in Auto Layout that define the position, size (width/height), alignment (horizontal/vertical center), and spacing of UI elements relative to the Safe Area, superview, or sibling views.`
    }
  ],

  mediumAnswers: [
    {
      id: "ma1",
      unit: 1,
      question: "Explain the features and main interface components of Xcode.",
      answer: `
**Xcode** is Apple's official Integrated Development Environment (IDE) for building, testing, debugging, and publishing applications for iOS, macOS, watchOS, and tvOS.

### Main Features of Xcode
1. **Code Editor:** Syntax-highlighted editor for writing Swift and Objective-C with live autocomplete and error hints.
2. **Interface Builder:** Built-in drag-and-drop visual designer for Storyboards and Auto Layout constraints.
3. **Simulator:** Tests iOS apps across virtual iPhone and iPad models without requiring physical hardware.
4. **Debugger:** Inspects console logs, runtime variables, memory, and breakpoints.
5. **Publishing Tools:** Archives, signs, and submits apps directly to App Store Connect.

### 4 Main Components of the Xcode Interface
| Component | Position | Function |
|---|---|---|
| **Navigator** | Left Panel | Displays all project files (\`.swift\`, \`.storyboard\`, \`Assets.xcassets\`). |
| **Editor** | Center Panel | Area for writing Swift code or visually designing screens on Canvas. |
| **Inspector** | Right Panel | Displays properties of selected items (Attributes, Size, Identity, Connections). |
| **Debug Area** | Bottom Panel | Shows console \`print()\` output, variable inspectors, and runtime errors. |
`
    },
    {
      id: "ma2",
      unit: 1,
      question: "Explain Storyboard and its main components. How do you set an Initial View Controller?",
      answer: `
**Definition:** A **Storyboard** (\`.storyboard\`) is a visual interface design file in Xcode used to design multiple application screens and define screen-to-screen navigation flows using Segues.

### Storyboard File Types
- \`Main.storyboard\` — Contains the main screens and navigation hierarchy of the app.
- \`LaunchScreen.storyboard\` — Displays the splash screen while the app starts up.

### Main Components of Storyboard
1. **View Controller:** Represents a single screen (e.g., Login Screen, Home Screen).
2. **Initial View Controller:** The first screen displayed when the app launches (indicated by an entry arrow \`→\`).
3. **Canvas:** Central visual area where UI components are dropped and arranged.
4. **Navigator:** Left document outline listing Storyboard scenes and view hierarchy.
5. **Inspector:** Right panel used to edit attributes, size, class identity, and outlet/action connections.

### Steps to Set Initial View Controller
1. Open \`Main.storyboard\`.
2. Select the desired View Controller on the canvas.
3. Open **Attributes Inspector** on the right panel.
4. Enable the checkbox **Is Initial View Controller**.
`
    },
    {
      id: "ma3",
      unit: 2,
      question: "Explain MVC architecture in UIKit with a neat diagram and advantages.",
      answer: `
**MVC (Model–View–Controller)** is the foundational software architectural pattern used in UIKit to organize application code into three distinct layers.

[[svg:mvc-arch]]

### Components of MVC
1. **Model:** Manages application data structures, state, and business logic (e.g., User profile, arrays, API/database calls). It never communicates directly with the View.
2. **View:** Displays visual UI elements to the user (\`UILabel\`, \`UIButton\`, \`UITextField\`, Storyboard layout).
3. **Controller (\`UIViewController\`):** Coordinates communication between Model and View—receives user events via \`@IBAction\`, processes Model data, and updates the View via \`@IBOutlet\`.

### Advantages of MVC
- **Separation of Responsibilities:** UI design is cleanly isolated from business logic.
- **Easy Maintenance & Debugging:** Issues in UI vs data logic are easy to pinpoint.
- **Code Reusability:** Models and custom Views can be reused across screens.
- **Better Code Organization:** Keeps \`ViewController.swift\` structured and modular.
`
    },
    {
      id: "ma4",
      unit: 2,
      question: "Explain UIView and UIViewController with their key responsibilities and properties.",
      answer: `
### 1. UIView
**UIView** is the fundamental building block of UIKit representing a rectangular area on screen. All visible UI components (\`UILabel\`, \`UIButton\`, \`UIImageView\`, \`UITextField\`) are subclasses of \`UIView\`.
- **Functions:** Acts as a parent container (View Hierarchy), organizes layouts, supports Auto Layout constraints, handles touch interactions, and supports animations.
- **Key Properties:** \`backgroundColor\`, \`frame\`, \`bounds\`, \`alpha\`, \`isHidden\`, \`layer.cornerRadius\`.

### 2. UIViewController
**UIViewController** is the core UIKit class responsible for managing one complete screen of an application (e.g., \`LoginViewController\`, \`HomeViewController\`).
- **Responsibilities:**
  1. Manages the screen's root \`view\` hierarchy.
  2. Connects Storyboard UI to Swift logic via \`IBOutlet\` and \`IBAction\`.
  3. Controls the 5-stage **View Lifecycle** (\`viewDidLoad\`, \`viewWillAppear\`, etc.).
  4. Handles user interactions and updates UI dynamically.
  5. Manages screen navigation (Segues / Navigation Controller).
`
    },
    {
      id: "ma5",
      unit: 2,
      question: "Explain the 5 lifecycle methods of UIViewController in order with a code snippet.",
      answer: `
A \`UIViewController\` transitions through five primary lifecycle callback methods as a screen loads, appears, and disappears:

[[svg:vc-lifecycle]]

1. **\`viewDidLoad()\`** — Called once when the view hierarchy is loaded into memory. Used for one-time initial UI setup (colors, initial labels, setting delegates/dataSources).
2. **\`viewWillAppear(_ animated: Bool)\`** — Called right before the view is about to become visible on screen. Used to refresh dynamic data.
3. **\`viewDidAppear(_ animated: Bool)\`** — Called immediately after the view appears on screen. Used to start animations or track screen analytics.
4. **\`viewWillDisappear(_ animated: Bool)\`** — Called right before the view is removed or covered by another screen. Used to save unsaved state or pause timers.
5. **\`viewDidDisappear(_ animated: Bool)\`** — Called after the view has completely left the screen. Used to stop background observers or release resources.

\`\`\`swift
override func viewDidLoad() {
    super.viewDidLoad()
    view.backgroundColor = .white
    print("Home Screen Loaded")
}

override func viewWillAppear(_ animated: Bool) {
    super.viewWillAppear(animated)
    print("View will appear")
}
\`\`\`
`
    },
    {
      id: "ma6",
      unit: 3,
      question: "Explain the different types of Gesture Recognizers in UIKit with an example.",
      answer: `
**Definition:** Gesture Recognizers are UIKit objects (\`UIGestureRecognizer\` subclasses) that detect and interpret physical touch interactions on a screen or view.

### 5 Main Types of Gesture Recognizers
1. **\`UITapGestureRecognizer\`** — Detects single or multiple taps on a view (e.g., opening a card, double-tap to like).
2. **\`UISwipeGestureRecognizer\`** — Detects rapid directional swipes: left, right, up, or down (e.g., switching pages).
3. **\`UIPinchGestureRecognizer\`** — Detects two-finger pinch/spread movements for zooming (e.g., photo gallery zoom).
4. **\`UIPanGestureRecognizer\`** — Detects continuous dragging movements across the screen (e.g., drawing apps, draggable cards).
5. **\`UILongPressGestureRecognizer\`** — Detects pressing and holding for a specified duration (e.g., opening context menus).

### Swift Example (Tap Gesture)
\`\`\`swift
@IBOutlet weak var infoLabel: UILabel!

@IBAction func screenTapped(_ sender: UITapGestureRecognizer) {
    infoLabel.text = "Screen Tapped"
}
\`\`\`
`
    },
    {
      id: "ma7",
      unit: 2,
      question: "Explain the importance of Safe Area in iOS app design.",
      answer: `
**Definition:** **Safe Area** is the visible, unobstructed region of an iOS screen where UI elements can be placed without overlapping system hardware or UI overlays.

[[svg:safe-area]]

### Importance of Safe Area
1. **Prevents Content Overlapping:** Ensures labels and headers are not hidden behind the **notch / Dynamic Island** or **status bar**, and buttons stay clear above the **home indicator**.
2. **Supports Different Screen Sizes:** Automatically adjusts insets across iPhone SE, iPhone 15/16, and iPad models.
3. **Supports Device Rotation:** Adapts layout spacing automatically between Portrait and Landscape modes.
4. **Improves User Experience & Accessibility:** Guarantees all controls remain readable and comfortably tappable.
5. **Integrates with Auto Layout:** Provides \`safeAreaLayoutGuide\` Top, Bottom, Leading, and Trailing constraints inside Interface Builder.
`
    },
    {
      id: "ma8",
      unit: 3,
      question: "Explain Auto Layout and the different types of constraints with examples.",
      answer: `
**Auto Layout** is UIKit's responsive layout engine that positions and sizes UI elements dynamically using **constraints** rather than fixed coordinates.

### 4 Types of Auto Layout Constraints
1. **Alignment Constraints:** Align UI elements horizontally or vertically (e.g., *Center Horizontally in Container*, *Center Vertically*, *Leading/Trailing Alignment*).
2. **Size Constraints:** Explicitly specify width and height of a control (e.g., \`Button Width = 150\`, \`Button Height = 50\`).
3. **Spacing Constraints:** Define fixed distances between two adjacent UI elements (e.g., 20 pt vertical gap between a Label and TextField).
4. **Relative Constraints:** Position elements relative to screen edges, **Safe Area**, or another view using Top Space, Bottom Space, Leading Space, and Trailing Space (e.g., \`Bottom Space = 40\` above the Safe Area).
`
    },
    {
      id: "ma9",
      unit: 1,
      question: "Differentiate between UIKit and SwiftUI with brief examples.",
      answer: `
| Parameter | UIKit | SwiftUI |
|---|---|---|
| **Released** | 2008 | 2019 |
| **Programming Style** | **Imperative** (specify *how* UI mutates step-by-step) | **Declarative** (describe *what* UI should look like) |
| **UI Design** | Storyboard (Interface Builder) or Code | Pure Swift Code only |
| **Language** | Swift or Objective-C | Swift only |
| **Minimum iOS** | iOS 2+ | iOS 13+ |

**UIKit Example (Imperative):**
\`\`\`swift
nameLabel.text = "Hello John"
nameLabel.font = UIFont.boldSystemFont(ofSize: 24)
view.addSubview(nameLabel)
\`\`\`

**SwiftUI Example (Declarative):**
\`\`\`swift
Text("Hello John")
    .font(.system(size: 24, weight: .bold))
\`\`\`
`
    },
    {
      id: "ma10",
      unit: 2,
      question: "Explain UITableView and UICollectionView with a UITableView implementation.",
      answer: `
Both \`UITableView\` and \`UICollectionView\` are UIKit data-display components built to render large collections of items efficiently:

- **UITableView:** Displays structured data in a **single-column vertical scrollable list** of rows (e.g., Contacts, Messages, Settings). Requires conforming to \`UITableViewDataSource\`.
- **UICollectionView:** Displays data items in flexible **multi-column grids** or custom layouts (e.g., Photo Gallery, E-Commerce Product Catalog).

### UITableView Swift Implementation
\`\`\`swift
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
    }
  ],

  longAnswers: [
    {
      id: "la1",
      unit: 1,
      question: "Explain Xcode, Storyboard, and Interface Builder in detail with their components, file types, and shortcuts.",
      answer: `
### 1. Xcode IDE & Workspace Components
**Xcode** is Apple's official Integrated Development Environment (IDE) for building, testing, debugging, and publishing iOS, macOS, watchOS, and tvOS applications.

[[svg:xcode-workspace]]

- **Navigator (Left):** Displays project files, Swift classes, Storyboards, and \`Assets.xcassets\`.
- **Editor (Center):** Writes Swift/Objective-C code or displays Storyboard visual layouts (splits via Assistant Editor \`⌘⌥↩\`).
- **Inspector (Right):** Edits properties of selected UI elements (Identity, Attributes, Size, Connections \`⌘⌥6\`).
- **Debug Area (Bottom):** Displays runtime \`print()\` output, breakpoints, and errors.

**Core Project Files:** \`AppDelegate.swift\` (app lifecycle), \`SceneDelegate.swift\` (window/scene), \`ViewController.swift\` (screen logic), \`Main.storyboard\` (visual screens), \`LaunchScreen.storyboard\` (splash screen), and \`Assets.xcassets\` (images/icons).

**Key Shortcuts:** \`⌘N\` (New File), \`⌘⇧N\` (New Project), \`⌘R\` (Build & Run), \`⌘B\` (Build), \`⌘.\` (Stop), \`⌘⇧K\` (Clean Build), \`⌘⌥↩\` (Assistant Editor).

---

### 2. Storyboard & Initial View Controller
A **Storyboard** (\`.storyboard\`) visually designs multiple application screens (**View Controllers**) on a **Canvas** and connects them using **Segues**.
- **Initial View Controller:** The first screen launched at startup (marked by an entry arrow). Configured in *Attributes Inspector → Is Initial View Controller*.

[[svg:storyboard-flow]]

---

### 3. Interface Builder & Comparison
**Interface Builder** is the drag-and-drop visual editor integrated inside Xcode providing the Object Library (\`⌘⇧L\`), Canvas, and Inspectors to configure UI elements and link \`IBOutlet\` / \`IBAction\` / \`Delegate\` / \`DataSource\` connections without manually coding frames.

| Storyboard | Interface Builder |
|---|---|
| Visual \`.storyboard\` file containing app screens | Visual editing tool built inside Xcode |
| Stores layouts and Segue navigation | Provides Canvas, Inspectors, and Object Library |
`
    },
    {
      id: "la2",
      unit: 1,
      question: "Explain IBOutlet and IBAction in detail with syntax, differences, Xcode connection steps, and a working Swift program.",
      answer: `
### 1. Concept Overview
**Outlets** and **Actions** bridge visual Storyboard UI components with Swift controller logic in \`ViewController.swift\`.

[[svg:outlet-action]]

### 2. IBOutlet
- **Definition:** Connects a UI element in Storyboard to a Swift property so code can read or mutate its properties (text, color, image, visibility).
- **Syntax:** \`@IBOutlet weak var messageLabel: UILabel!\`
  - \`@IBOutlet\`: Exposes property to Interface Builder.
  - \`weak\`: Avoids strong reference cycles (retain cycles).
  - \`UILabel!\`: Implicitly unwrapped optional UI element.

### 3. IBAction
- **Definition:** Connects a UI control event (tap, switch toggle, slider movement) to a Swift method executed when the user interacts.
- **Syntax:** \`@IBAction func buttonTapped(_ sender: UIButton) { ... }\`

### 4. Difference Between IBOutlet and IBAction
| Feature | IBOutlet | IBAction |
|---|---|---|
| **Role** | Access/modify UI component | Handle user interaction events |
| **Declaration** | Swift Property (\`weak var\`) | Swift Function (\`func\`) |
| **Direction** | Code reads/updates UI | UI triggers Code execution |

### 5. Steps to Connect in Xcode
1. Open \`Main.storyboard\` and drag a \`UILabel\` and \`UIButton\` onto the screen.
2. Press \`Command + Option + Enter\` to open **Assistant Editor**.
3. Hold **Control**, drag from the UI element into \`ViewController.swift\`.
4. Choose **Outlet** or **Action**, enter a name, and click **Connect**. (Manage/remove links via **Connections Inspector** \`⌘⌥6\`).

### 6. Complete Working Swift Program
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
      id: "la3",
      unit: 1,
      question: "Compare UIKit and SwiftUI thoroughly with full imperative and declarative Swift code examples.",
      answer: `
### 1. Overview
Apple offers two primary UI frameworks for iOS: **UIKit** (traditional imperative framework) and **SwiftUI** (modern declarative framework).

### 2. Detailed Comparison Matrix
| Feature | UIKit | SwiftUI |
|---|---|---|
| **Release Year** | 2008 | 2019 |
| **Paradigm** | **Imperative** (manual state mutation) | **Declarative** (describe desired state) |
| **Design Method** | Storyboard / Interface Builder or Code | Swift Code only (with live Xcode Canvas Preview) |
| **Languages** | Swift and Objective-C | Swift only |
| **Minimum iOS** | iOS 2+ | iOS 13+ |
| **Control Style** | Delegates, \`IBOutlet\`, \`IBAction\` | State bindings (\`@State\`, \`@Binding\`) |
| **UI Updates** | Developer manually updates \`label.text\` | Framework auto-updates UI when state changes |

### 3. UIKit Code Example (Imperative Approach)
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

### 4. SwiftUI Code Example (Declarative Approach)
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
    },
    {
      id: "la4",
      unit: 2,
      question: "Explain the UIKit framework and MVC architecture with classes, features, diagram, and advantages.",
      answer: `
### 1. UIKit Framework
**UIKit** is Apple's foundational framework for developing graphical, interactive user interfaces for iPhone and iPad apps in Swift or Objective-C.
- **Key Features:** Ready-made UI components (\`UILabel\`, \`UIButton\`, \`UITextField\`, \`UIImageView\`, \`UITableView\`, \`UICollectionView\`), Touch & Gesture event handling, Navigation management (\`UINavigationController\`), Auto Layout, Animations, and Storyboard integration.
- **Core Classes:** \`UIView\`, \`UIViewController\`, \`UILabel\`, \`UIButton\`, \`UITextField\`, \`UIImageView\`, \`UITableView\`, \`UICollectionView\`.

### 2. MVC Architecture in UIKit
UIKit strictly follows the **Model–View–Controller (MVC)** architectural pattern to separate data, UI, and coordination logic.

[[svg:mvc-arch]]

1. **Model:** Holds application data and business logic (structs, databases, APIs). Independent of UI.
2. **View:** Visual interface elements shown on screen (\`UIView\` subclasses in Storyboard).
3. **Controller (\`UIViewController\`):** Mediates between Model and View—receives user events via \`IBAction\`, updates Model, and refreshes View via \`IBOutlet\`.

### 3. Advantages of MVC
- Clean separation of concerns between UI and business logic.
- Easier maintenance, debugging, and unit testing.
- Reusable Model and View components across multiple screens.
`
    },
    {
      id: "la5",
      unit: 2,
      question: "Explain UIView, View Hierarchy, UIViewController, and all 5 View Lifecycle methods with Swift code.",
      answer: `
### 1. UIView & View Hierarchy
**UIView** is the rectangular base building block of UIKit. Every visible component inherits from \`UIView\`.
- **Properties:** \`backgroundColor\`, \`frame\` (external coordinates), \`bounds\` (internal coordinates), \`alpha\` (transparency), \`isHidden\`, \`layer.cornerRadius\`.
- **View Hierarchy:** A parent–child container tree where the root \`UIView\` manages child subviews (\`UILabel\`, \`UIButton\`, \`UIImageView\`, \`UITextField\`).

[[svg:view-hierarchy]]

### 2. UIViewController & Lifecycle Methods
**UIViewController** manages a single screen, its root \`view\`, user actions, navigation, and 5-stage lifecycle:

[[svg:vc-lifecycle]]

1. \`viewDidLoad()\` — Called once when view loads into memory (initial UI setup).
2. \`viewWillAppear(_ animated:)\` — Called before screen becomes visible (refresh data).
3. \`viewDidAppear(_ animated:)\` — Called after screen appears (start animations/tracking).
4. \`viewWillDisappear(_ animated:)\` — Called before leaving screen (save state/pause).
5. \`viewDidDisappear(_ animated:)\` — Called after screen disappears (cleanup).

### 3. Swift Implementation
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
      id: "la6",
      unit: 2,
      question: "Explain Safe Area in iOS development, its importance, constraints, and usage with Auto Layout.",
      answer: `
### 1. What is Safe Area?
**Safe Area** is the visible, unobstructed portion of an iOS screen where application content can be safely rendered without overlapping system elements such as the **notch / Dynamic Island, status bar, navigation bar, tab bar, rounded corners, or home indicator**.

[[svg:safe-area]]

### 2. Importance of Safe Area
- **Prevents Content Occlusion:** Keeps headlines out from behind the notch and bottom buttons above the home indicator.
- **Device Independence:** Adapts automatically from iPhone SE to iPhone 15/16 Pro Max and iPads.
- **Rotation Support:** Dynamically updates side/top/bottom insets in Portrait and Landscape modes.
- **Professional UX & Accessibility:** Keeps controls easy to read and comfortably tappable.

### 3. Safe Area Constraints & Code Usage
- **Common Constraints:** Top Space, Bottom Space, Leading Space, and Trailing Space pinned to \`safeAreaLayoutGuide\`.
- **Example Login Button Layout:** Center Horizontally, \`Width = 120\`, \`Height = 50\`, and \`Bottom Space = 40\` from Safe Area bottom.
- **Programmatic Access:** \`view.safeAreaLayoutGuide\` for Auto Layout anchors or \`view.safeAreaInsets\` for manual padding calculations.
`
    },
    {
      id: "la7",
      unit: 2,
      question: "Explain different UI Elements in UIKit, Static vs Dynamic Data Display, Assets.xcassets, and write a UITableView program.",
      answer: `
### 1. Categories of UI Elements
| Category | Components | Purpose |
|---|---|---|
| **Display** | \`UILabel\`, \`UIImageView\` | Show text and images |
| **Input** | \`UIButton\`, \`UITextField\`, \`UITextView\` | Capture taps, single-line & multi-line input |
| **Selection** | \`UISwitch\`, \`UISlider\`, \`UISegmentedControl\` | Toggle ON/OFF, range values, segments |
| **Data Display** | \`UITableView\`, \`UICollectionView\` | Render vertical lists and grid galleries |

### 2. Static vs Dynamic Data & Assets.xcassets
- **Static Data:** Hardcoded text (\`label.text = "Welcome"\`).
- **Dynamic Data:** Updated at runtime from user input, database, or API (\`label.text = "Hello \\(userName)"\`).
- **Assets.xcassets:** Stores Image Sets across **1x** (standard), **2x** (Retina), and **3x** (Super Retina) resolutions. Loaded using \`UIImage(named: "profileImage")\`.

### 3. Complete UITableView List Program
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
      id: "la8",
      unit: 3,
      question: "Explain UIButton, UISwitch, and UISlider in detail with their properties/states and Swift programs.",
      answer: `
### 1. Comparison Table
| Control | Purpose | Key Properties / States | Example |
|---|---|---|---|
| **UIButton** | Triggers action on tap | States: \`.normal\`, \`.highlighted\`, \`.disabled\`, \`.selected\` | Login / Submit |
| **UISwitch** | Boolean ON/OFF toggle | \`isOn\` (\`Bool\`) | Dark Mode / Wi-Fi |
| **UISlider** | Selects value in continuous range | \`value\`, \`minimumValue\`, \`maximumValue\` | Volume / Brightness |

### 2. Combined Swift Implementation (UIButton + UISwitch + UISlider)
\`\`\`swift
import UIKit

class ViewController: UIViewController {
    @IBOutlet weak var statusLabel: UILabel!
    @IBOutlet weak var volumeLabel: UILabel!
    @IBOutlet weak var volumeSlider: UISlider!

    override func viewDidLoad() {
        super.viewDidLoad()
    }

    // 1. UIButton Action
    @IBAction func buttonClicked(_ sender: UIButton) {
        statusLabel.text = "Button Pressed"
    }

    // 2. UISwitch Action (Dark Mode)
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

    // 3. UISlider Action (Volume)
    @IBAction func sliderValueChanged(_ sender: UISlider) {
        let value = Int(sender.value)
        volumeLabel.text = "Volume: \\(value)"
    }
}
\`\`\`
`
    },
    {
      id: "la9",
      unit: 3,
      question: "Explain UITextField, IBOutlet, and IBAction with properties and a complete Swift input validation program.",
      answer: `
### 1. UITextField Overview
**UITextField** accepts single-line text input from the user via keyboard (username, email, password, search).
- **Important Properties:**
  - \`text\` — Current input string (\`String?\`).
  - \`placeholder\` — Gray hint shown when field is empty.
  - \`isSecureTextEntry\` — Masks characters for passwords (\`true\`/\`false\`).
  - \`keyboardType\` — Keyboard style (\`.default\`, \`.emailAddress\`, \`.numberPad\`).

### 2. IBOutlet & IBAction Role
- \`@IBOutlet\` binds \`nameTextField\` and \`messageLabel\` to Swift so we can read entered text and write back output.
- \`@IBAction\` executes when the user taps the submit \`UIButton\`.

### 3. Complete Swift Program (Accept Name + Validate + Welcome Message)
\`\`\`swift
import UIKit

class ViewController: UIViewController {
    @IBOutlet weak var nameTextField: UITextField!
    @IBOutlet weak var messageLabel: UILabel!

    override func viewDidLoad() {
        super.viewDidLoad()
        nameTextField.placeholder = "Enter your full name"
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
`
    },
    {
      id: "la10",
      unit: 3,
      question: "Explain Gesture Recognizers in detail, covering all 5 types, applications, and Swift programs for Tap and Swipe.",
      answer: `
### 1. What are Gesture Recognizers?
**Gesture Recognizers** (\`UIGestureRecognizer\`) are UIKit objects attached to views to detect and respond to physical touch gestures without manually tracking low-level touch coordinates.

### 2. Five Types of Gesture Recognizers
| Class | Gesture | Description | Application |
|---|---|---|---|
| \`UITapGestureRecognizer\` | Tap | Single or multiple taps | Select card, double-tap to like |
| \`UISwipeGestureRecognizer\` | Swipe | Fast directional swipe (L/R/U/D) | Carousel navigation, swipe delete |
| \`UIPinchGestureRecognizer\` | Pinch | Two-finger zoom in/out | Photo gallery & maps zoom |
| \`UIPanGestureRecognizer\` | Pan/Drag | Continuous finger drag | Drawing canvas, drag cards |
| \`UILongPressGestureRecognizer\` | Long Press | Press and hold for duration | Context menu, drag-reorder |

### 3. Swift Implementation (Tap + Swipe)
\`\`\`swift
import UIKit

class ViewController: UIViewController {
    @IBOutlet weak var infoLabel: UILabel!

    override func viewDidLoad() {
        super.viewDidLoad()
    }

    @IBAction func screenTapped(_ sender: UITapGestureRecognizer) {
        infoLabel.text = "Screen Tapped"
    }

    @IBAction func swipeDetected(_ sender: UISwipeGestureRecognizer) {
        infoLabel.text = "Swiped Successfully"
    }
}
\`\`\`
*(In Main.storyboard, drag both Gesture Recognizers onto the View and connect each to its respective \`@IBAction\`.)*
`
    },
    {
      id: "la11",
      unit: 3,
      question: "Explain Auto Layout, all constraint types, Safe Area integration, Storyboard line colors, Update Frames, and Ambiguous vs Conflicting constraints.",
      answer: `
### 1. What is Auto Layout & Why Do We Need It?
**Auto Layout** is UIKit's constraint-based layout system that dynamically adjusts UI element positions and sizes across varying screen sizes (iPhone SE, iPhone 15, iPad) and device orientations (Portrait/Landscape). Before Auto Layout, hardcoded frame coordinates caused overlapping and cut-off elements on different devices.

### 2. Four Types of Constraints
1. **Alignment Constraints:** Align horizontally or vertically (Center Horizontally, Center Vertically, Leading, Trailing).
2. **Size Constraints:** Set explicit width/height (\`Width = 150\`, \`Height = 50\`).
3. **Spacing Constraints:** Control gaps between adjacent elements.
4. **Relative Constraints:** Anchor Top, Bottom, Leading, and Trailing edges relative to the **Safe Area** or sibling views.

### 3. Auto Layout Storyboard Symbols
[[svg:autolayout-lines]]

- **Blue Lines:** All constraints are valid, complete, and view frame matches rules.
- **Orange Lines:** Constraints are valid, but the view on Canvas is misplaced → Fix using **Resolve Auto Layout Issues → Update Frames**.
- **Red Lines:** Missing constraints (**Ambiguous Layout**) or impossible rules (**Conflicting Constraints**).

### 4. Ambiguous Layout vs Conflicting Constraints
| Parameter | Ambiguous Layout | Conflicting Constraints |
|---|---|---|
| **Cause** | Insufficient constraints to determine exact position or size | Two or more rules contradict each other |
| **Example** | Button lacks width, height, or vertical position | \`Width = 100\` AND \`Width = 200\` simultaneously |
`
    }
  ]
};
