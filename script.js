// ===== Which Programming Language Are You? =====

// ---- 1. The results ----
// Add or remove languages here. The key ("python") is what answers point to.
const LANGUAGES = {
  python: {
    name: "Python",
    emoji: "🐍",
    text: "Friendly, chill and good at almost everything. People come to you first when they need help."
  },
  javascript: {
    name: "JavaScript",
    emoji: "⚡",
    text: "Fast, flexible and a little chaotic. You say yes to everything and somehow make it work."
  },
  c: {
    name: "C",
    emoji: "🔧",
    text: "No-nonsense and close to the metal. You like knowing exactly how things work underneath."
  },
  rust: {
    name: "Rust",
    emoji: "🦀",
    text: "Careful and principled. You'd rather get it right than get it fast, and it pays off."
  },
  java: {
    name: "Java",
    emoji: "☕",
    text: "Stable and reliable. You like structure and following conventions."
  },
  lua: {
    name: "Lua",
    emoji: "🌙",
    text: "Lightweight and flexible. You enjoy scripting and embedding yourself in other systems."
  }
  
};

// ---- 2. The questions ----
// Each answer has the text and the language(s) it gives a point to.
const QUESTIONS = [
  {
    question: "It's Saturday. What are you doing?",
    answers: [
      { text: "Learning a new hobby, just because", gives: ["python"] },
      { text: "Starting 3 projects at once", gives: ["javascript"] },
      { text: "Taking apart something to see how it works", gives: ["c"] },
      { text: "Planning the week properly", gives: ["rust", "java"] }
    ]
  },
  {
    question: "Your friend's code has a bug. You...",
    answers: [
      { text: "Explain it calmly and help fix it", gives: ["python", "lua"] },
      { text: "Hack a quick fix, it works now!", gives: ["javascript"] },
      { text: "Open a debugger and step through every line", gives: ["c"] },
      { text: "Explain why it should never have compiled", gives: ["rust"] }
    ]
  },
  {
    question: "What does your desk look like?",
    answers: [
      { text: "Clean, everything has a label", gives: ["java", "rust"] },
      { text: "Organised chaos, but I know where everything is", gives: ["javascript"] },
      { text: "Just a laptop and a drink", gives: ["lua"] },
      { text: "Wires, tools and a half-built gadget", gives: ["c"] }
    ]
  },
  {
    question: "Pick a superpower.",
    answers: [
      { text: "Speak every language in the world", gives: ["python"] },
      { text: "Be everywhere at once", gives: ["javascript", "lua", "java"] },
      { text: "X-ray vision, see how everything works inside", gives: ["c"] },
      { text: "Nothing can ever hurt you", gives: ["rust"] }
    ]
  },
  {
    question: "In a group project, you're the one who...",
    answers: [
      { text: "Writes the plan and keeps everyone organised", gives: ["java"] },
      { text: "Does a bit of everything", gives: ["python", "javascript"] },
      { text: "Makes it run faster", gives: ["c", "lua"] },
      { text: "Checks everyone's work before it's handed in", gives: ["rust"] }
    ]
  },
  {
    question: "How do you learn something new?",
    answers: [
      { text: "Follow a step-by-step tutorial", gives: ["java", "python"] },
      { text: "Just start building and search as I go", gives: ["javascript"] },
      { text: "Read the docs properly first", gives: ["rust", "c"] },
      { text: "Find the simplest way and stick to it", gives: ["lua"] }
    ]
  },
  {
    question: "Your phone is...",
    answers: [
      { text: "The newest one, I love new things", gives: ["javascript", "rust"] },
      { text: "Old but works perfectly, why change it?", gives: ["c", "java"] },
      { text: "A clean home screen with only a few apps", gives: ["lua"] },
      { text: "Full of apps for literally everything", gives: ["python"] }
    ]
  },
  {
    question: "You're going on a long trip. You...",
    answers: [
      { text: "Plan every stop in a spreadsheet", gives: ["java"] },
      { text: "Wing it and see what happens", gives: ["javascript"] },
      { text: "Take the fastest route, no detours", gives: ["lua"] },
      { text: "Chat with everyone you meet on the way", gives: ["python"] }
    ]
  },
  {
    question: "A friend asks for help with something you've never done.",
    answers: [
      { text: "\"Sure! I'll figure it out\"", gives: ["python", "javascript"] },
      { text: "\"Give me a bit to understand it properly first\"", gives: ["rust", "c"] },
      { text: "\"Let's keep it simple and do the basics\"", gives: ["lua"] },
      { text: "\"Let's follow the official guide\"", gives: ["java"] }
    ]
  },
  {
    question: "Pick a pet.",
    answers: [
      { text: "A golden retriever: friendly with everyone", gives: ["python", "java"] },
      { text: "A cat: low effort, does its own thing", gives: ["lua"] },
      { text: "A crab: tough shell, takes no risks", gives: ["rust"] },
      { text: "A hamster running at full speed", gives: ["c"] }
    ]
  }
];

// ---- 3. Grab the parts of the page we need ----
const home = document.getElementById("home");
const editor = document.querySelector(".editor");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const progressEl = document.getElementById("progress");
const barFill = document.getElementById("barFill");
const questionText = document.getElementById("questionText");
const answersEl = document.getElementById("answers");

// ---- 4. The state of the quiz ----
let current = 0;  // which question we're on (0 = first)
let scores = {};  // e.g. { python: 2, javascript: 1, c: 0, rust: 0 }

// Show one screen, hide the other two
function showScreen(screen) {
  quizScreen.hidden = true;
  resultScreen.hidden = true;
  screen.hidden = false;
}

const terminal = document.getElementById("terminal");

// adds one line to the terminal; type is a colour: "prompt", "ok" or "muted"
function logToTerminal(text, type = "") {
  const line = document.createElement("div");
  line.className = type;
  line.textContent = text;
  terminal.appendChild(line);
  terminal.scrollTop = terminal.scrollHeight;  // always show the newest line
}

// ---- 5. Start (or restart) the quiz ----
function startQuiz() {
  current = 0;
  scores = {};
  for (const key in LANGUAGES) scores[key] = 0;
  home.hidden = true;
  editor.hidden = false;
  terminal.innerHTML = "";                       // NEW: clear old lines (for "run() again")
  logToTerminal("$ node quiz.js", "prompt");     // NEW: first line, in green
  showScreen(quizScreen);
  showQuestion();
}

// ---- 6. Show the current question ----
function showQuestion() {
  const q = QUESTIONS[current];

  progressEl.textContent = `Question ${current + 1} / ${QUESTIONS.length}`;
  barFill.style.width = (current / QUESTIONS.length) * 100 + "%";
  questionText.textContent = q.question;

   answersEl.innerHTML = "";               // clear the old buttons

   for (const answer of q.answers) {
    const btn = document.createElement("button");
    btn.textContent = answer.text;
    btn.addEventListener("click", () => pickAnswer(answer));
    answersEl.appendChild(btn);
   }

  // TODO (you): make the answer buttons
  // 1. empty #answers:  answersEl.innerHTML = "";
  // 2. for each answer in q.answers:
  //      - create a <button> with document.createElement("button")
  //      - set its text to answer.text
  //      - when it's clicked, call pickAnswer(answer)
  //      - add it to answersEl with appendChild
}

// ---- 7. When an answer is picked ----
function pickAnswer(answer) {
  for (const lang of answer.gives) {
    scores[lang] += 1;
  }
  logToTerminal(`> picked "${answer.text}"`);    // NEW
  current++;
  if (current < QUESTIONS.length) {
    showQuestion();
  } else {
    showResult();
  }
}

// ---- 8. Work out and show the winner ----
function showResult() {
  // 1. find the winner (you already have this)
  let best = null;
  for (const key in scores) {
    if (best === null || scores[key] > scores[best]) {
      best = key;
    }
  }

  // 2. fill in the result (you already have this)
  const lang = LANGUAGES[best];
  logToTerminal(`✔ done, result: ${lang.name}`, "ok");
  document.getElementById("resultEmoji").textContent = lang.emoji;
  document.getElementById("resultName").textContent = lang.name;
  document.getElementById("resultText").textContent = lang.text;

  // 3. NEW: the breakdown bars go here
  const breakdown = document.getElementById("breakdown");
  breakdown.innerHTML = "";              // clear bars from the last time

  for (const key in scores) {
    const pct = Math.round(scores[key] / scores[best] * 100);
    const row = document.createElement("div");
    row.className = "bar-row";
    row.innerHTML = `
      <span class="bar-label">${LANGUAGES[key].name}</span>
      <div class="bar-track"><div class="bar-value" style="width: ${pct}%"></div></div>
      <span class="bar-pct">${pct}%</span>`;
    document.getElementById("breakdown").appendChild(row);
  }


  // 4. show the result screen (you already have this, keep it last)
  showScreen(resultScreen);
}
// ---- 9. Buttons ----
document.getElementById("startBtn").addEventListener("click", startQuiz);
document.getElementById("againBtn").addEventListener("click", startQuiz);
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !home.hidden) startQuiz();
});