const quizData = [
        { 
          q: "What does HTML stand for?",
          c: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlink and Text Markup Language"], 
          a: 0 
        },
        { 
          q: "Which CSS property is used to change the text color?",
          c: ["font-color", "text-color", "color", "foreground-color"], 
          a: 2 
        },
        { 
          q: "What does 'DOM' stand for?", 
          c: ["Document Object Model", "Data Object Management", "Digital Operational Method", "Document Oriented Markup"], 
          a: 0
        },
        { 
          q: "Which JavaScript method adds an element to end of array?", 
          c: ["append()", "push()", "add()", "insert()"], 
          a: 1 
        },
        { 
          q: "Correct way to declare variable in JS (ES6+)?", 
          c: ["var myVar", "let myVar", "const myVar", "Both let and const"], 
          a: 3 
        },
        { 
          q: "Which HTML tag links external CSS?", 
          c: ["<css>", "<link>", "<style>", "<stylesheet>"], 
          a: 1
        },
        { 
          q: "What does CSS stand for?", 
          c: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style Sheets", "Colorful Style Sheets"],
          a: 1
        },
        { 
          q: "Which operator compares value and type in JS?", 
          c: ["==", "===", "=", "!="], 
          a: 1 
        },
        { 
          q: "Purpose of 'alt' attribute in img?", 
          c: ["Specify image width", "Provide alternative text", "Set border", "Define source"], 
          a: 1
        },
        { 
            q: "Which CSS property makes text bold?", 
            c: ["text-weight", "font-weight", "font-style", "text-style"], 
            a: 1
        }
];



let current = 0, score = 0, quizCompleted = false;

const saveState = () => localStorage.setItem("quizState", JSON.stringify({ current, score, quizCompleted }));
const loadState = () => JSON.parse(localStorage.getItem("quizState")) || null;
const clearState = () => localStorage.removeItem("quizState");
const go = page => window.location.href = page;

// ---------- INDEX ----------
const initIndex = () => {
  const btn = document.getElementById("startQuizBtn");
  btn && btn.addEventListener("click", () => {
    clearState();
    current = score = 0; quizCompleted = false;
    go("quiz.html");
  });
};

// ---------- QUIZ ----------
const initQuiz = () => {
  const state = loadState();
  if (state && !state.quizCompleted) { current = state.current; score = state.score; }
  renderQ();
};

const renderQ = () => {
  const q = quizData[current];
  document.getElementById("questionText").textContent = q.q;
  const choices = document.getElementById("choicesContainer");
  choices.innerHTML = "";
  q.c.forEach((choice, i) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = choice;
    btn.onclick = () => checkAns(i, btn);
    choices.appendChild(btn);
  });
  document.getElementById("nextBtn").style.display = "none";
  updateUI();
};

const checkAns = (i, btn) => {
  const q = quizData[current];
  const allBtns = document.querySelectorAll(".choice-btn");
  allBtns.forEach(b => b.disabled = true);
  if (i === q.a) { score++; btn.classList.add("correct"); }
  else { btn.classList.add("incorrect"); allBtns[q.a].classList.add("correct"); }
  document.getElementById("nextBtn").style.display = "inline-flex";
  document.getElementById("scoreDisplay").textContent = `Score: ${score}`;
  saveState();
};

const finishQuiz = () => {
  quizCompleted = true;
  saveState();
  go("results.html");
};


const nextQ = () => {
  current++;
  if (current >= quizData.length) finishQuiz();
  else renderQ();
  saveState();
};

const updateUI = () => {
  document.getElementById("progressFill").style.width = (current / quizData.length) * 100 + "%";
  document.getElementById("questionCounter").textContent = `Question ${current + 1} of ${quizData.length}`;
};


// ---------- RESULTS ----------
const initResults = () => {
  const state = loadState();
  if (state) score = state.score;
  const total = quizData.length, percent = Math.round((score / total) * 100);
  document.getElementById("finalScore").textContent = score;
  document.getElementById("totalQuestions").textContent = total;
  document.getElementById("scorePercentage").textContent = percent + "%";
  document.getElementById("correctCount").textContent = score;
  document.getElementById("incorrectCount").textContent = total - score;
  setMsg(percent);
};

const setMsg = p => {
  const msg = document.getElementById("performanceMessage"),
        icon = document.getElementById("resultsIcon");
  if (p >= 90) { msg.textContent = "Outstanding! 🌟"; icon.textContent = "🏆"; }
  else if (p >= 80) { msg.textContent = "Excellent! 🎉"; icon.textContent = "🎉"; }
  else if (p >= 70) { msg.textContent = "Great job! 👏"; icon.textContent = "👏"; }
  else if (p >= 60) { msg.textContent = "Good effort! 📚"; icon.textContent = "📚"; }
  else if (p >= 50) { msg.textContent = "Not bad! 💪"; icon.textContent = "💪"; }
  else { msg.textContent = "Keep practicing! 🌱"; icon.textContent = "🌱"; }
};

const restartQuiz = () => { clearState(); go("quiz.html"); };
const goHome = () => { clearState(); go("index.html"); };

// ---------- APP INIT ----------
document.addEventListener("DOMContentLoaded", () => {
  const page = window.location.pathname.split("/").pop();
  if (!page || page === "index.html") initIndex();
  else if (page === "quiz.html") {
    document.getElementById("nextBtn").onclick = nextQ;
    initQuiz();
  }
  else if (page === "results.html") {
    document.getElementById("restartBtn").onclick = restartQuiz;
    document.getElementById("homeBtn").onclick = goHome;
    initResults();
  }
});
