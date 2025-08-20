let score = 0;
let wickets = 0;
let overs = 0;
let balls = 0;

let players = { hardik: 0, sky: 0 };
let striker = "hardik";
let freeHit = false;

function updateDisplay() {
  document.getElementById("team-score").innerText = `Score: ${score}/${wickets}`;
  document.getElementById("overs").innerText = `Overs: ${overs}.${balls}`;

  document.getElementById("hardik").innerText =
    `hardik: ${players.hardik}` + (striker === "hardik" ? "*" : "");
  document.getElementById("sky").innerText =
    `sky: ${players.sky}` + (striker === "sky" ? "*" : "");

  document.getElementById("hardik").classList.toggle("striker", striker === "hardik");
  document.getElementById("sky").classList.toggle("striker", striker === "sky");
}

function addRun(runs) {
  score += runs;
  players[striker] += runs;

  // Odd runs => switch striker
  if (runs % 2 !== 0) switchStriker();

  // Valid ball unless it's free hit
  if (!freeHit) {
    ballCount();
  } else {
    freeHit = false; // consume free hit
  }

  updateDisplay();
}

function extra(type) {
  if (type === "wide" || type === "bye" || type === "legbye") {
    score += 1; // only team score
  } else if (type === "noball") {
    score += 1; // team score
    players[striker] += 1; // also striker gets run
    // no valid ball
  } else if (type === "freehit") {
    score += 1;
    freeHit = true;
  }
  updateDisplay();
}

function wicket(type) {
  if (freeHit) {
    alert("No wicket on Free Hit!");
    freeHit = false;
    return;
  }

  if (wickets < 10) {
    wickets++;
    // Simulate a new batsman (reset striker’s score to 0)
    players[striker] = 0;
  }

  ballCount();
  updateDisplay();
}

function ballCount() {
  balls++;
  if (balls === 6) {
    balls = 0;
    overs++;
    switchStriker(); // switch at end of over
  }
}

function switchStriker() {
  striker = striker === "hardik" ? "sky" : "hardik";
  updateDisplay();
}

function resetGame() {
  score = 0;
  wickets = 0;
  overs = 0;
  balls = 0;
  players = { hardik: 0, sky: 0 };
  striker = "hardik"; // FIXED: correct reset
  freeHit = false;
  updateDisplay();
}

// Initial Display
updateDisplay();
