# Application Design and Development for iOS (`CONT_24ITH-350`) — EST Preparation Portal

> ### 🌐 **Live Website Link:**  
> 👉 **[https://niraj-tot.github.io/ios-est-portal/](https://niraj-tot.github.io/ios-est-portal/)**  
> *(Click the link above to open the live interactive preparation portal from any device!)*

---

A responsive web application and interactive study portal prepared for the **60-Mark End Semester Theory (EST) Examination** (Units 1, 2 & 3).

---

## 🎯 Syllabus & Exam Priority

| Unit | Main Topics | Exam Priority | Course Outcomes |
|---|---|---|---|
| **Unit 1** | Xcode, Storyboard, Interface Builder, `IBOutlet`, `IBAction`, UIKit vs SwiftUI | **High** | CO1, CO2, CO3 |
| **Unit 2** | UIKit, MVC Architecture, Safe Area, `UIView`, `UIViewController` Lifecycle, UI Elements, Data Display, `Assets.xcassets` | **Very High** | CO2, CO3, CO4, CO5 |
| **Unit 3** | `UIButton`, `UISwitch`, `UISlider`, `UITextField`, Gesture Recognizers, Auto Layout, Constraints, Ambiguous vs Conflicting | **Very High** | CO3, CO4, CO5 |

---

## 🚀 Portal Features

1. **Blueprint & Last-Minute Revision Sheet:**
   - Complete syllabus breakdown, dual 60-mark exam patterns (`10×2M + 4×5M + 2×10M` and `5×2M + 4×5M + 3×10M`), time budgeting, study priority order, core Swift syntax reference, Xcode shortcuts grid, and 26 quick revision cards.

2. **Guided Study Mode (Topic-by-Topic Tutor):**
   - 9 sequential modules across Units 1 → 3 featuring plain-language intuition, exam-ready answers, Swift code examples, interactive MCQ checkpoints with instant explanations, and `localStorage` mastery progress tracking.

3. **Complete Unit-Wise Syllabus Notes (Units 1–3) + Diagrams:**
   - Expandable notes covering every lecture topic (`1.1` to `3.14`) with 8 embedded vector diagrams (Xcode Workspace, Storyboard Flow, IBOutlet/IBAction Bridge, MVC Architecture, Safe Area, View Hierarchy, UIViewController Lifecycle, and Auto Layout Line Colors).

4. **Swift UIKit Programs Lab (11 Programs):**
   - Complete Swift code for `UIButton` Hello World, `UITextField` Welcome validation, `UISwitch` Dark Mode, `UISlider` Volume, `UIImageView` + `Assets.xcassets`, `UITableViewDataSource`, `UILabel`, `UITapGestureRecognizer`, `UISwipeGestureRecognizer`, `UIViewController` lifecycle, and UIKit vs SwiftUI.
   - Includes a **Hide Code (Practice)** self-test scratchpad and one-click code copy.

5. **Curated Q&A Bank (2M, 5M, 10M):**
   - 36 exam questions (15 × 2-Mark, 10 × 5-Mark, 11 × 10-Mark) with live keyword search, mark/unit filters, and expandable model answers.

6. **60-Mark Mock EST Papers Simulator:**
   - 3 full 60-mark mock papers with a 3-hour countdown timer, marking schemes, model solutions, and per-question progress tracking (`0 / 16` + Reset Progress).

7. **Interactive iOS UIKit Simulator & Auto Layout Debugger:**
   - Live iPhone bezel sandbox for `UIButton`, `UITextField` (`isSecureTextEntry`), `UISwitch`, `UISlider`, and Gesture Recognizers with a Safe Area guide toggle.
   - Auto Layout debugger simulating **Blue** (valid), **Orange** (misplaced → **Update Frames**), and **Red** (**Ambiguous Layout** / **Conflicting Constraints**) across iPhone 15 / iPhone SE and Portrait / Landscape orientations.

---

## 💻 How to Run Locally

1. **Direct:** Open `index.html` in any modern web browser.
2. **Local Server:**
   ```powershell
   python -m http.server 8000 --directory "ios-est-site"
   ```
   Then open `http://localhost:8000` in your browser.
