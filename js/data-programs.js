// Application Design and Development for iOS — Complete Exam Swift Programs Data
window.IOS_PROGRAMS = [
  {
    id: "prog1",
    number: 1,
    title: "Hello World Application (UIButton + UILabel)",
    unit: 1,
    priority: "Very High",
    concepts: ["UIViewController", "UILabel", "UIButton", "IBOutlet", "IBAction"],
    question: "Write a Swift program to display 'Hello World!' on launch and change the label text to 'Button Clicked!' when a button is tapped.",
    storyboardSetup: [
      "Drag a UILabel and a UIButton onto Main.storyboard.",
      "Ctrl + Drag UILabel → ViewController.swift as Outlet named messageLabel.",
      "Ctrl + Drag UIButton → ViewController.swift as Action named clickMeTapped."
    ],
    code: `import UIKit

class ViewController: UIViewController {

    @IBOutlet weak var messageLabel: UILabel!

    override func viewDidLoad() {
        super.viewDidLoad()
        messageLabel.text = "Hello World!"
    }

    @IBAction func clickMeTapped(_ sender: UIButton) {
        messageLabel.text = "Button Clicked!"
    }
}`,
    explanation: [
      "`import UIKit` imports Apple's UI framework containing `UIViewController`, `UILabel`, and `UIButton`.",
      "`@IBOutlet weak var messageLabel: UILabel!` connects the Storyboard label to Swift code so its text can be modified.",
      "`viewDidLoad()` runs automatically when the screen loads into memory and sets the initial text to `Hello World!`.",
      "`@IBAction func clickMeTapped(_ sender: UIButton)` executes whenever the user taps the button and updates `messageLabel.text`."
    ],
    expectedOutput: "On launch: label shows \"Hello World!\". After tapping the button: label updates immediately to \"Button Clicked!\"."
  },
  {
    id: "prog2",
    number: 2,
    title: "Accept Name and Display Welcome Message (UITextField)",
    unit: 3,
    priority: "Must Practice",
    concepts: ["UITextField", "UILabel", "UIButton", "Nil-Coalescing (??)", "String Interpolation"],
    question: "Write a Swift program to accept a user's name through UITextField and display a welcome message in UILabel when a submit button is clicked.",
    storyboardSetup: [
      "Add UITextField (nameTextField), UIButton (Submit), and UILabel (messageLabel) in Main.storyboard.",
      "Connect nameTextField and messageLabel as @IBOutlet properties.",
      "Connect Submit button as @IBAction submitButtonTapped."
    ],
    code: `import UIKit

class ViewController: UIViewController {

    @IBOutlet weak var nameTextField: UITextField!
    @IBOutlet weak var messageLabel: UILabel!

    override func viewDidLoad() {
        super.viewDidLoad()
    }

    @IBAction func submitButtonTapped(_ sender: UIButton) {
        let name = nameTextField.text ?? ""

        if name.isEmpty {
            messageLabel.text = "Please enter your name"
        } else {
            messageLabel.text = "Welcome, \\(name)!"
        }
    }
}`,
    explanation: [
      "`nameTextField.text` is an optional (`String?`), so `?? \"\"` safely unwraps it to an empty string if nil.",
      "`if name.isEmpty` validates empty input so the user receives a helpful prompt rather than `Welcome, !`.",
      "String interpolation `\"Welcome, \\(name)!\"` injects the entered name dynamically into `messageLabel.text`."
    ],
    expectedOutput: "If empty → \"Please enter your name\". If user enters \"Nitik\" → \"Welcome, Nitik!\"."
  },
  {
    id: "prog3",
    number: 3,
    title: "Dark Mode Toggle Using UISwitch",
    unit: 3,
    priority: "Must Practice",
    concepts: ["UISwitch", "sender.isOn", "view.backgroundColor", "textColor"],
    question: "Write a Swift program using UISwitch to toggle Dark Mode ON/OFF and dynamically update the screen background and label colors.",
    storyboardSetup: [
      "Add a UISwitch and a UILabel (statusLabel) onto Main.storyboard.",
      "Connect statusLabel as an @IBOutlet.",
      "Ctrl + Drag UISwitch → ViewController.swift as @IBAction (Event: Value Changed) named switchChanged."
    ],
    code: `import UIKit

class ViewController: UIViewController {

    @IBOutlet weak var statusLabel: UILabel!

    override func viewDidLoad() {
        super.viewDidLoad()
    }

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
}`,
    explanation: [
      "`sender.isOn` returns a `Bool`: `true` when the switch is ON, `false` when OFF.",
      "When ON, `view.backgroundColor` switches to `.black` and `statusLabel.textColor` changes to `.white` for contrast.",
      "When OFF, colors revert cleanly to `.white` background and `.black` text."
    ],
    expectedOutput: "Switch ON → Black background, white text \"Dark Mode ON\". Switch OFF → White background, black text \"Dark Mode OFF\"."
  },
  {
    id: "prog4",
    number: 4,
    title: "Volume Control Using UISlider",
    unit: 3,
    priority: "Must Practice",
    concepts: ["UISlider", "sender.value", "Float to Int Conversion", "Real-Time Update"],
    question: "Write a Swift program using UISlider to read a continuous volume value and display it as an integer inside a UILabel.",
    storyboardSetup: [
      "Drag a UISlider and UILabel onto Main.storyboard.",
      "In Attributes Inspector, set UISlider Minimum = 0, Maximum = 100, Initial Value = 50.",
      "Connect valueLabel and volumeSlider as @IBOutlets and sliderValueChanged as @IBAction."
    ],
    code: `import UIKit

class ViewController: UIViewController {

    @IBOutlet weak var valueLabel: UILabel!
    @IBOutlet weak var volumeSlider: UISlider!

    override func viewDidLoad() {
        super.viewDidLoad()
        valueLabel.text = "Volume: \\(Int(volumeSlider.value))"
    }

    @IBAction func sliderValueChanged(_ sender: UISlider) {
        let value = Int(sender.value)
        valueLabel.text = "Volume: \\(value)"
    }
}`,
    explanation: [
      "`sender.value` holds the current slider position as a `Float` (e.g., `47.62`).",
      "`Int(sender.value)` converts the decimal Float into a clean whole integer (`47`).",
      "As the user drags the slider thumb, `sliderValueChanged` fires continuously and updates `valueLabel`."
    ],
    expectedOutput: "Dragging slider updates label live: \"Volume: 0\" up to \"Volume: 100\"."
  },
  {
    id: "prog5",
    number: 5,
    title: "Display Image Using UIImageView & Assets.xcassets",
    unit: 2,
    priority: "High",
    concepts: ["UIImageView", "UIImage(named:)", "Assets.xcassets", "contentMode"],
    question: "Write a Swift program to load an image named 'profileImage' from Assets.xcassets and display it cleanly inside a UIImageView.",
    storyboardSetup: [
      "Open Assets.xcassets → click '+' → New Image Set → rename it to profileImage.",
      "Drop PNG/JPG assets into 1x, 2x, 3x slots.",
      "Drag UIImageView onto Main.storyboard and connect it as @IBOutlet weak var imageView: UIImageView!."
    ],
    code: `import UIKit

class ViewController: UIViewController {

    @IBOutlet weak var imageView: UIImageView!

    override func viewDidLoad() {
        super.viewDidLoad()
        imageView.image = UIImage(named: "profileImage")
        imageView.contentMode = .scaleAspectFit
    }
}`,
    explanation: [
      "`UIImage(named: \"profileImage\")` fetches the matching image set from `Assets.xcassets` without needing a file extension.",
      "`imageView.contentMode = .scaleAspectFit` preserves the image's natural aspect ratio without distortion or cropping.",
      "Note: Image name string must match the Asset Set name case-sensitively."
    ],
    expectedOutput: "Displays 'profileImage' neatly scaled within the UIImageView frame."
  },
  {
    id: "prog6",
    number: 6,
    title: "Display Scrollable List Using UITableView",
    unit: 2,
    priority: "Must Practice (10M Favorite)",
    concepts: ["UITableView", "UITableViewDataSource", "numberOfRowsInSection", "cellForRowAt", "IndexPath"],
    question: "Write a complete Swift program to display an array of names in a UITableView using the UITableViewDataSource protocol.",
    storyboardSetup: [
      "Drag a UITableView onto Main.storyboard and constrain it to all 4 Safe Area edges.",
      "Connect it as @IBOutlet weak var tableView: UITableView!.",
      "Conform ViewController to UITableViewDataSource and assign tableView.dataSource = self."
    ],
    code: `import UIKit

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
}`,
    explanation: [
      "`UITableViewDataSource` is the protocol that supplies row counts and cell views to the table.",
      "`tableView.dataSource = self` registers the ViewController as the data provider inside `viewDidLoad()`.",
      "`numberOfRowsInSection` returns `names.count` (4 rows).",
      "`cellForRowAt` runs for each visible row, assigning `names[indexPath.row]` to the cell's text label."
    ],
    expectedOutput: "Renders a vertical scrollable list displaying 4 rows: Alice, Bob, Charlie, David."
  },
  {
    id: "prog7",
    number: 7,
    title: "Display Dynamic Text Using UILabel",
    unit: 2,
    priority: "Medium",
    concepts: ["UILabel", "String Interpolation", "viewDidLoad"],
    question: "Write a Swift program to display a variable name inside a UILabel using string interpolation.",
    storyboardSetup: [
      "Drag a UILabel onto Main.storyboard.",
      "Connect it to ViewController.swift as @IBOutlet weak var nameLabel: UILabel!."
    ],
    code: `import UIKit

class ViewController: UIViewController {

    @IBOutlet weak var nameLabel: UILabel!

    override func viewDidLoad() {
        super.viewDidLoad()
        let name = "Nitik"
        nameLabel.text = "Name: \\(name)"
    }
}`,
    explanation: [
      "`let name = \"Nitik\"` declares an immutable constant string.",
      "`nameLabel.text = \"Name: \\(name)\"` uses Swift string interpolation to combine static text and variable data."
    ],
    expectedOutput: "Label displays: \"Name: Nitik\" when the screen loads."
  },
  {
    id: "prog8",
    number: 8,
    title: "Detect Tap Using UITapGestureRecognizer",
    unit: 3,
    priority: "Very High",
    concepts: ["UITapGestureRecognizer", "IBAction", "Touch Interaction"],
    question: "Write a Swift program to detect a tap gesture on the screen using UITapGestureRecognizer and update a UILabel.",
    storyboardSetup: [
      "Add a UILabel (infoLabel) onto the View Controller.",
      "Open Object Library (⌘⇧L), search 'Tap Gesture Recognizer', and drag it onto the main View.",
      "Ctrl + Drag the Tap Gesture Recognizer object into ViewController.swift to create @IBAction screenTapped."
    ],
    code: `import UIKit

class ViewController: UIViewController {

    @IBOutlet weak var infoLabel: UILabel!

    override func viewDidLoad() {
        super.viewDidLoad()
    }

    @IBAction func screenTapped(_ sender: UITapGestureRecognizer) {
        infoLabel.text = "Screen Tapped"
    }
}`,
    explanation: [
      "`UITapGestureRecognizer` monitors touch events for a quick tap.",
      "When tapped, UIKit invokes `screenTapped(_:)`, updating `infoLabel.text` to `Screen Tapped`."
    ],
    expectedOutput: "Tapping anywhere on the attached view changes the label text to \"Screen Tapped\"."
  },
  {
    id: "prog9",
    number: 9,
    title: "Detect Swipe Using UISwipeGestureRecognizer (Bonus)",
    unit: 3,
    priority: "High",
    concepts: ["UISwipeGestureRecognizer", "Swipe Direction", "IBAction"],
    question: "Write a Swift program using UISwipeGestureRecognizer to detect a swipe gesture and display 'Swiped Successfully'.",
    storyboardSetup: [
      "Drag a Swipe Gesture Recognizer from Object Library onto the main View in Main.storyboard.",
      "Set its Swipe direction (Right/Left/Up/Down) in the Attributes Inspector.",
      "Connect it as @IBAction func swipeDetected(_ sender: UISwipeGestureRecognizer)."
    ],
    code: `import UIKit

class ViewController: UIViewController {

    @IBOutlet weak var swipeLabel: UILabel!

    override func viewDidLoad() {
        super.viewDidLoad()
    }

    @IBAction func swipeDetected(_ sender: UISwipeGestureRecognizer) {
        swipeLabel.text = "Swiped Successfully"
    }
}`,
    explanation: [
      "`UISwipeGestureRecognizer` recognizes a rapid finger movement in a configured direction.",
      "Supports `.right`, `.left`, `.up`, and `.down` directions (configured per recognizer)."
    ],
    expectedOutput: "Swiping across the view updates `swipeLabel` to \"Swiped Successfully\"."
  },
  {
    id: "prog10",
    number: 10,
    title: "UIViewController 5-Stage Lifecycle Implementation (Bonus)",
    unit: 2,
    priority: "Very High",
    concepts: ["UIViewController", "viewDidLoad", "viewWillAppear", "viewDidAppear", "viewWillDisappear", "viewDidDisappear"],
    question: "Write a Swift program demonstrating a custom UIViewController subclass implementing the view lifecycle methods.",
    storyboardSetup: [
      "Create a new Cocoa Touch Class (⌘N) subclassing UIViewController named HomeViewController.",
      "Select the screen in Storyboard → Identity Inspector → set Class to HomeViewController."
    ],
    code: `import UIKit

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
}`,
    explanation: [
      "Always call `super.viewDidLoad()` / `super.viewWillAppear(animated)` before custom logic.",
      "`viewDidLoad()` executes once when loaded into memory; appearance methods execute every time the screen transitions in or out."
    ],
    expectedOutput: "Debug Console prints lifecycle callbacks in exact chronological order during navigation."
  },
  {
    id: "prog11",
    number: 11,
    title: "UIKit (Imperative) vs SwiftUI (Declarative) Code Comparison",
    unit: 1,
    priority: "High",
    concepts: ["UIKit", "SwiftUI", "Imperative", "Declarative", "NSLayoutConstraint"],
    question: "Write both UIKit and SwiftUI programs to display centered bold text 'Hello John' to demonstrate Imperative vs Declarative approaches.",
    storyboardSetup: [
      "UIKit example runs purely programmatically without Storyboard outlets using NSLayoutConstraint.",
      "SwiftUI example declares a View struct returning a Text body."
    ],
    code: `// --- APPROACH 1: UIKit (Imperative) ---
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

// --- APPROACH 2: SwiftUI (Declarative) ---
import SwiftUI

struct ContentView: View {
    var body: some View {
        Text("Hello John")
            .font(.system(size: 24, weight: .bold))
            .foregroundColor(.black)
    }
}`,
    explanation: [
      "**UIKit (Imperative):** Explicitly creates the `UILabel`, assigns properties one by one, adds it to `view`, disables autoresizing masks, and activates center constraints.",
      "**SwiftUI (Declarative):** Simply declares *what* the UI should look like (`Text` with modifiers); the framework handles layout automatically."
    ],
    expectedOutput: "Both programs display centered bold black text \"Hello John\" on screen."
  }
];
