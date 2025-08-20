A simple interactive **Cricket Scoreboard Web Application** built using **HTML, CSS, and JavaScript**.  
It simulates real-time cricket scoring for two players (**hardik** and **sky**) and maintains the team score, wickets, overs, and striker rotation.
##  Features
-  Display **team score** in `runs/wickets` format.  
-  Display **player scores** with the striker highlighted using an asterisk `(*)`.  
-  Track **overs** in `overs.balls` format.  
-  Buttons for cricket events:
- Runs: `1, 2, 3, 4, 6`    - Wicket, LBW  
- Extras: `Wide, No Ball, Free Hit, Bye, Leg Bye`  
-  Automatic striker rotation for odd runs and at the end of an over.  
-  Manual **Switch Striker** button.  
-  **Reset** button to restart the game.  
-  Handles **free hit logic** (no wicket, no valid ball increment).  
-  Responsive design with styled buttons and hover effects.  

---

## How to Run the Application
1. Install **VS Code** if not already installed.  
2. Clone or download this project folder (or copy files into a new folder `CricketScoreboard`).  
CricketScoreboard/
├── index.html
├── styles.css
├── script.js
└── README.md

markdown
Copy
Edit
3. Open the folder in **VS Code**.  
4. Install the **Live Server** extension (by Ritwick Dey) in VS Code.  
5. Right-click on `index.html` → **Open with Live Server**.  
6. The application will open in your browser. 🎉  

---

##  Assumptions Made
- The scoreboard is designed for **two openers only (Rahul and Rohit)**.  
- When a wicket falls, the new batsman is **always considered Rahul** (to simplify logic).  
- Maximum **10 wickets** allowed (game ends when all are out).  
- Free Hit rules:
- Wickets are **not counted** on Free Hit.  
- The ball does **not increment** for Free Hit deliveries.  
- Byes, Leg Byes, and Wides add **1 run to the team total** but not to the striker.  
- No database or server is used; this is a **frontend-only simulation**.  
- The UI is kept **minimal and responsive** without using frameworks like Bootstrap or React (as per assignment).  

---

##  Learning Outcomes
- Use of **HTML5** for structure, **CSS3** for styling, and **JavaScript** for interactivity.  
- Handling **DOM manipulation** and **event listeners** in JavaScript.  
- Implementing **real cricket rules** (runs, extras, wickets, overs, free hits, striker changes).  
- Building a **responsive, user-friendly web application**.  

---

## 👨 Author
- **Anish **  
- Department of IT, Chaitanya Bharathi Institute of Technology 