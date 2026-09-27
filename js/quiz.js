/* =========================================================
   CosmoQuiz - quiz.js
   Holds the sample question bank (based on the Sri Lankan
   national school curriculum, grades 6-11) and all the
   quiz related logic used on learn.php and quiz.html.
   ========================================================= */

/* ---- Subjects that currently have quiz content ---- */
var readySubjects = ["science", "maths", "ict", "english", "history"];

/* Each question object looks like:
   { question: "...", options: ["a","b","c","d"], correct: 0, explanation: "..." }
   They are grouped by subject and then by difficulty (easy / medium / hard). */
var QUESTIONS = {

  science: {
    easy: [
      { question: "What do plants use to make their own food?", options: ["Water only", "Sunlight, water and carbon dioxide", "Soil only", "Air only"], correct: 1, explanation: "Plants make food through photosynthesis, using sunlight, water and carbon dioxide." },
      { question: "Which organ pumps blood around the human body?", options: ["Lungs", "Brain", "Heart", "Kidney"], correct: 2, explanation: "The heart is a muscular organ that pumps blood through the body." },
      { question: "Which of these is a source of light?", options: ["Moon", "Sun", "Mirror", "Book"], correct: 1, explanation: "The Sun produces its own light, while the Moon only reflects sunlight." },
      { question: "What is the normal state of water at room temperature?", options: ["Solid", "Gas", "Liquid", "Plasma"], correct: 2, explanation: "At room temperature, water stays in its liquid form." },
      { question: "Which gas do humans breathe in for survival?", options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"], correct: 1, explanation: "Humans need oxygen for respiration to release energy from food." }
    ],
    medium: [
      { question: "Which part of the cell controls its activities?", options: ["Cell wall", "Nucleus", "Cytoplasm", "Vacuole"], correct: 1, explanation: "The nucleus contains DNA and controls the activities of the cell." },
      { question: "What is the process by which plants lose water through leaves called?", options: ["Respiration", "Transpiration", "Photosynthesis", "Germination"], correct: 1, explanation: "Transpiration is the loss of water vapour from plant leaves." },
      { question: "Which force pulls objects towards the centre of the Earth?", options: ["Magnetism", "Friction", "Gravity", "Tension"], correct: 2, explanation: "Gravity is the force that attracts objects towards the Earth." },
      { question: "What type of energy is stored in food?", options: ["Kinetic energy", "Chemical energy", "Sound energy", "Light energy"], correct: 1, explanation: "Food stores chemical energy which our body converts into usable energy." },
      { question: "Which of these is a renewable energy source?", options: ["Coal", "Petroleum", "Solar energy", "Natural gas"], correct: 2, explanation: "Solar energy comes from the sun and does not run out, unlike fossil fuels." }
    ],
    hard: [
      { question: "What is the powerhouse of the cell?", options: ["Ribosome", "Mitochondria", "Golgi body", "Nucleus"], correct: 1, explanation: "Mitochondria produce energy (ATP) for the cell, so they are called its powerhouse." },
      { question: "Which law states that force equals mass times acceleration?", options: ["Newton's First Law", "Newton's Second Law", "Newton's Third Law", "Law of Gravitation"], correct: 1, explanation: "Newton's Second Law is expressed as F = m x a." },
      { question: "What is the chemical symbol for Sodium?", options: ["So", "S", "Na", "Sd"], correct: 2, explanation: "Sodium's chemical symbol, Na, comes from its Latin name Natrium." },
      { question: "Which blood vessels carry blood away from the heart?", options: ["Veins", "Arteries", "Capillaries", "Valves"], correct: 1, explanation: "Arteries carry oxygen-rich blood away from the heart to the body." },
      { question: "What is the pH value of a neutral substance?", options: ["0", "7", "14", "10"], correct: 1, explanation: "A pH value of 7 is neutral, below 7 is acidic and above 7 is basic." }
    ]
  },

  maths: {
    easy: [
      { question: "What is 12 + 15?", options: ["25", "27", "26", "28"], correct: 1, explanation: "12 + 15 = 27." },
      { question: "What is the next number in the pattern 2, 4, 6, 8, ?", options: ["9", "10", "11", "12"], correct: 1, explanation: "The pattern increases by 2 each time, so the next number is 10." },
      { question: "How many sides does a triangle have?", options: ["2", "3", "4", "5"], correct: 1, explanation: "A triangle is a shape with exactly 3 sides." },
      { question: "What is 9 x 3?", options: ["27", "18", "21", "24"], correct: 0, explanation: "9 multiplied by 3 equals 27." },
      { question: "Which fraction is equal to half?", options: ["1/3", "2/4", "3/5", "1/5"], correct: 1, explanation: "2/4 simplifies to 1/2, which is a half." }
    ],
    medium: [
      { question: "What is the value of x in x + 8 = 20?", options: ["10", "11", "12", "13"], correct: 2, explanation: "x = 20 - 8 = 12." },
      { question: "What is the area of a rectangle with length 8cm and width 5cm?", options: ["13 cm²", "40 cm²", "35 cm²", "45 cm²"], correct: 1, explanation: "Area of rectangle = length x width = 8 x 5 = 40 cm²." },
      { question: "What is 25% of 200?", options: ["25", "50", "75", "100"], correct: 1, explanation: "25% of 200 = 0.25 x 200 = 50." },
      { question: "What is the perimeter of a square with side 6cm?", options: ["12 cm", "18 cm", "24 cm", "36 cm"], correct: 2, explanation: "Perimeter of a square = 4 x side = 4 x 6 = 24 cm." },
      { question: "Simplify: 3(x + 2)", options: ["3x + 2", "3x + 6", "x + 6", "3x + 5"], correct: 1, explanation: "Multiply 3 by each term: 3x + 6." }
    ],
    hard: [
      { question: "Solve for x: 2x - 5 = 11", options: ["6", "7", "8", "9"], correct: 2, explanation: "2x = 16, so x = 8." },
      { question: "What is the value of Pi rounded to two decimal places?", options: ["3.14", "3.41", "3.12", "3.16"], correct: 0, explanation: "Pi is approximately 3.14159, which rounds to 3.14." },
      { question: "What is the square root of 144?", options: ["11", "12", "13", "14"], correct: 1, explanation: "12 x 12 = 144, so the square root of 144 is 12." },
      { question: "In a right-angled triangle, which formula gives the hypotenuse?", options: ["a + b = c", "a² + b² = c²", "a x b = c", "a² - b² = c²"], correct: 1, explanation: "This is the Pythagorean theorem, used to find the hypotenuse." },
      { question: "What is the gradient of the line y = 3x + 4?", options: ["4", "3", "7", "1"], correct: 1, explanation: "In y = mx + c, m is the gradient, which is 3 here." }
    ]
  },

  ict: {
    easy: [
      { question: "What does CPU stand for?", options: ["Central Process Unit", "Central Processing Unit", "Computer Personal Unit", "Central Processor Utility"], correct: 1, explanation: "CPU stands for Central Processing Unit, the brain of the computer." },
      { question: "Which device is used to input text into a computer?", options: ["Monitor", "Printer", "Keyboard", "Speaker"], correct: 2, explanation: "A keyboard is used to type and input text." },
      { question: "Which of these is an output device?", options: ["Mouse", "Monitor", "Keyboard", "Scanner"], correct: 1, explanation: "A monitor displays output from the computer, so it is an output device." },
      { question: "What does 'www' stand for?", options: ["World Wide Web", "World Wide Wire", "Wide World Web", "Web World Wide"], correct: 0, explanation: "www stands for World Wide Web." },
      { question: "Which file extension is used for images?", options: [".docx", ".jpg", ".mp3", ".exe"], correct: 1, explanation: ".jpg is a common file extension used for image files." }
    ],
    medium: [
      { question: "What does RAM stand for?", options: ["Random Access Memory", "Read Access Memory", "Random Active Memory", "Read Active Module"], correct: 0, explanation: "RAM stands for Random Access Memory, used for temporary data storage." },
      { question: "Which software is used to create spreadsheets?", options: ["MS Word", "MS Excel", "MS PowerPoint", "MS Paint"], correct: 1, explanation: "MS Excel is spreadsheet software used for calculations and data tables." },
      { question: "What is the main function of an operating system?", options: ["Play games", "Manage hardware and software", "Browse the internet", "Type documents"], correct: 1, explanation: "An operating system manages the computer's hardware and software resources." },
      { question: "Which of these is a web browser?", options: ["Google Chrome", "MS Word", "Adobe Photoshop", "Windows Media Player"], correct: 0, explanation: "Google Chrome is a web browser used to access websites." },
      { question: "What does URL stand for?", options: ["Uniform Resource Locator", "Universal Result Link", "Unique Resource Locator", "United Resource Link"], correct: 0, explanation: "URL stands for Uniform Resource Locator, the address of a web page." }
    ],
    hard: [
      { question: "Which number system does a computer use internally?", options: ["Decimal", "Binary", "Octal", "Hexadecimal"], correct: 1, explanation: "Computers process data internally using the binary number system (0s and 1s)." },
      { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Text Markup Language", "Hyper Transfer Markup Language", "Hyper Text Modern Language"], correct: 0, explanation: "HTML stands for Hyper Text Markup Language, used to build web pages." },
      { question: "Which of these is an example of malicious software?", options: ["Firewall", "Antivirus", "Virus", "Browser"], correct: 2, explanation: "A virus is malicious software that can damage or disrupt a computer system." },
      { question: "What is the function of a firewall?", options: ["Speed up the internet", "Protect the network from unauthorised access", "Store files", "Print documents"], correct: 1, explanation: "A firewall protects a network by blocking unauthorised access." },
      { question: "Which of these is a programming language?", options: ["HTTP", "Python", "USB", "PDF"], correct: 1, explanation: "Python is a popular programming language used to write software." }
    ]
  },

  english: {
    easy: [
      { question: "Choose the correct plural of 'child'.", options: ["Childs", "Childes", "Children", "Childrens"], correct: 2, explanation: "'Children' is the correct irregular plural of 'child'." },
      { question: "Which word is a noun?", options: ["Run", "Quickly", "Happiness", "Blue"], correct: 2, explanation: "'Happiness' names a feeling, so it is a noun." },
      { question: "Choose the correct sentence.", options: ["She go to school", "She goes to school", "She going to school", "She gone to school"], correct: 1, explanation: "'She goes to school' is correct in the simple present tense." },
      { question: "What is the opposite of 'hot'?", options: ["Warm", "Cool", "Cold", "Boiling"], correct: 2, explanation: "'Cold' is the direct opposite of 'hot'." },
      { question: "Which word is a verb?", options: ["Jump", "Table", "Green", "Slow"], correct: 0, explanation: "'Jump' is an action word, making it a verb." }
    ],
    medium: [
      { question: "Identify the adjective in: 'The tall boy ran fast.'", options: ["Boy", "Tall", "Ran", "Fast"], correct: 1, explanation: "'Tall' describes the boy, so it is an adjective." },
      { question: "What is the past tense of 'go'?", options: ["Goed", "Gone", "Went", "Going"], correct: 2, explanation: "'Went' is the correct past tense form of the verb 'go'." },
      { question: "Choose the correctly punctuated sentence.", options: ["What is your name", "What is your name?", "what is your name?", "What is your name!"], correct: 1, explanation: "A question must end with a question mark and begin with a capital letter." },
      { question: "Which sentence uses a simile?", options: ["He is brave", "He is as brave as a lion", "He runs fast", "He is tall"], correct: 1, explanation: "A simile compares two things using 'as' or 'like'." },
      { question: "Choose the correct word: They ___ playing football now.", options: ["is", "am", "are", "be"], correct: 2, explanation: "'They' takes the plural verb form 'are'." }
    ],
    hard: [
      { question: "Identify the figure of speech: 'The classroom was a zoo.'", options: ["Simile", "Metaphor", "Alliteration", "Onomatopoeia"], correct: 1, explanation: "This is a metaphor, comparing the classroom directly to a zoo." },
      { question: "Which sentence is in the passive voice?", options: ["The cat chased the mouse", "The mouse was chased by the cat", "The cat is chasing the mouse", "The cat will chase the mouse"], correct: 1, explanation: "In passive voice, the subject receives the action, as in 'was chased by'." },
      { question: "Choose the correct conditional sentence.", options: ["If it rains, I stay home", "If it rains, I will stay home", "If it rain, I will stay home", "If it raining, I will stay home"], correct: 1, explanation: "The first conditional uses present tense in the 'if' clause and 'will' in the main clause." },
      { question: "What type of noun is 'team'?", options: ["Proper noun", "Collective noun", "Abstract noun", "Pronoun"], correct: 1, explanation: "'Team' refers to a group, making it a collective noun." },
      { question: "Choose the sentence with correct subject-verb agreement.", options: ["Each of the boys were happy", "Each of the boys was happy", "Each of the boys is happy", "Each of the boys are happy"], correct: 1, explanation: "'Each' is singular, so it takes the singular verb 'was'." }
    ]
  },

  history: {
    easy: [
      { question: "Who was the first President of Sri Lanka?", options: ["J.R. Jayewardene", "William Gopallawa", "R. Premadasa", "D.S. Senanayake"], correct: 1, explanation: "William Gopallawa became the first President of Sri Lanka in 1972." },
      { question: "In which year did Sri Lanka gain independence from British rule?", options: ["1945", "1948", "1950", "1952"], correct: 1, explanation: "Sri Lanka (then Ceylon) gained independence on 4 February 1948." },
      { question: "Which ancient city was the first capital of Sri Lanka?", options: ["Kandy", "Anuradhapura", "Polonnaruwa", "Colombo"], correct: 1, explanation: "Anuradhapura was the first capital of ancient Sri Lanka." },
      { question: "Who introduced Buddhism to Sri Lanka?", options: ["King Dutugemunu", "Arahat Mahinda", "King Vijaya", "King Devanampiyatissa"], correct: 1, explanation: "Arahat Mahinda introduced Buddhism to Sri Lanka during the reign of King Devanampiyatissa." },
      { question: "Which kingdom was the last kingdom of Sri Lanka?", options: ["Kandy Kingdom", "Kotte Kingdom", "Jaffna Kingdom", "Anuradhapura Kingdom"], correct: 0, explanation: "The Kandy Kingdom was the last independent kingdom, falling to the British in 1815." }
    ],
    medium: [
      { question: "Who built the famous rock fortress of Sigiriya?", options: ["King Dutugemunu", "King Kashyapa", "King Parakramabahu", "King Vijayabahu"], correct: 1, explanation: "King Kashyapa built the Sigiriya rock fortress in the 5th century." },
      { question: "Which European power first arrived in Sri Lanka in 1505?", options: ["British", "Dutch", "Portuguese", "French"], correct: 2, explanation: "The Portuguese were the first Europeans to arrive in Sri Lanka, in 1505." },
      { question: "Who is known as the 'Father of the Nation' in Sri Lanka?", options: ["D.S. Senanayake", "S.W.R.D. Bandaranaike", "J.R. Jayewardene", "Dudley Senanayake"], correct: 0, explanation: "D.S. Senanayake is regarded as the Father of the Nation for leading Sri Lanka to independence." },
      { question: "Which king built the famous irrigation tank system in ancient Sri Lanka?", options: ["King Dutugemunu", "King Parakramabahu the Great", "King Kashyapa", "King Vijaya"], correct: 1, explanation: "King Parakramabahu the Great built many irrigation tanks and is famous for the saying 'not even a little water should flow into the sea without being made useful to man.'" },
      { question: "The Kandyan Convention was signed in which year?", options: ["1802", "1815", "1820", "1833"], correct: 1, explanation: "The Kandyan Convention was signed in 1815, ending Kandyan independence." }
    ],
    hard: [
      { question: "Which treaty ended the Kandyan Kingdom's independence?", options: ["Treaty of Amiens", "Kandyan Convention", "Treaty of Versailles", "Colombo Agreement"], correct: 1, explanation: "The Kandyan Convention of 1815 formally ended the independence of the Kandyan Kingdom." },
      { question: "Who led the Uva-Wellassa rebellion of 1817-1818?", options: ["Keppetipola Disawe", "Puran Appu", "Veera Puran", "Gongalegoda Banda"], correct: 0, explanation: "Keppetipola Disawe was a key leader of the Uva-Wellassa Rebellion against British rule." },
      { question: "The Donoughmore Commission introduced which important reform?", options: ["Universal adult franchise", "Free education", "Land reform", "Language policy"], correct: 0, explanation: "The Donoughmore Constitution of 1931 introduced universal adult franchise to Ceylon." },
      { question: "Which ancient irrigation work is known as the 'Sea of Parakrama'?", options: ["Kala Wewa", "Minneriya Wewa", "Parakrama Samudra", "Nuwara Wewa"], correct: 2, explanation: "The Parakrama Samudra, built by King Parakramabahu I, is called the 'Sea of Parakrama'." },
      { question: "In which year was universal franchise granted in Ceylon?", options: ["1928", "1931", "1935", "1948"], correct: 1, explanation: "Universal adult franchise was granted to Ceylon in 1931 under the Donoughmore Constitution." }
    ]
  }

};

/* ---- Helper: get the icon for a subject (used by script.js too) ---- */
function getSubjectIcon(subject) {
  var icons = {
    science: "🔬", maths: "➗", ict: "🖥", gk: "🌐",
    english: "📖", history: "🏺", geography: "🌍", sports: "🔍"
  };
  return icons[subject] || "📘";
}

/* ---- Helper: capitalize the first letter of a subject key ---- */
function subjectLabel(subject) {
  var labels = {
    science: "Science", maths: "Maths", ict: "ICT", gk: "GK",
    english: "English", history: "History", geography: "Geography", sports: "Sports"
  };
  return labels[subject] || subject;
}

/* ---- Build the round of questions for a subject + difficulty ---- */
function buildQuizRound(subject, difficulty) {
  if (!QUESTIONS[subject] || !QUESTIONS[subject][difficulty]) {
    return [];
  }
  // copy the array so we don't change the original question bank
  var list = QUESTIONS[subject][difficulty].slice();
  return list;
}


/* =========================================================
   QUIZ STATE (only used on quiz.html)
   ========================================================= */
var currentQuestions = [];
var currentIndex = 0;
var userAnswers = [];
var quizStartTime = null;
var quizSubject = "science";
var quizDifficulty = "easy";

/* Runs only when the quiz elements exist on the page (quiz.html) */
function initQuizPage() {
  var questionTextEl = document.getElementById("questionText");
  if (!questionTextEl) return; // not on quiz.html

  quizSubject = localStorage.getItem("cq_subject") || "science";
  quizDifficulty = localStorage.getItem("cq_difficulty") || "easy";

  currentQuestions = buildQuizRound(quizSubject, quizDifficulty);
  currentIndex = 0;
  userAnswers = new Array(currentQuestions.length).fill(null);
  quizStartTime = new Date().getTime();

  document.getElementById("quizSubjectTitle").innerText = subjectLabel(quizSubject) + " Quiz";

  renderQuestion();

  document.getElementById("optionsGrid").addEventListener("click", handleOptionClick);
  document.getElementById("nextBtn").addEventListener("click", goNext);
  document.getElementById("prevBtn").addEventListener("click", goPrev);
  document.getElementById("explainBtn").addEventListener("click", toggleExplanation);
  document.getElementById("backToLearn").addEventListener("click", function () {
    window.location.href = "learn.php";
  });

  // round complete modal buttons
  document.getElementById("playAgainBtn").addEventListener("click", function () {
    document.getElementById("roundCompleteModal").classList.remove("show");
    currentIndex = 0;
    userAnswers = new Array(currentQuestions.length).fill(null);
    quizStartTime = new Date().getTime();
    renderQuestion();
  });
  document.getElementById("backToLearnBtn").addEventListener("click", function () {
    window.location.href = "learn.php";
  });
  document.getElementById("reviewAnswerBtn").addEventListener("click", function () {
    document.getElementById("roundCompleteModal").classList.remove("show");
    openReviewModal();
  });

  // review modal buttons
  document.getElementById("closeReviewModal").addEventListener("click", function () {
    document.getElementById("reviewModal").classList.remove("show");
    document.getElementById("roundCompleteModal").classList.add("show");
  });
  document.getElementById("reviewBackBtn").addEventListener("click", function () {
    window.location.href = "learn.php";
  });
}

function renderQuestion() {
  var total = currentQuestions.length;
  var q = currentQuestions[currentIndex];

  document.getElementById("quizCount").innerText = (currentIndex + 1) + "/" + total;
  document.getElementById("quizProgressFill").style.width = (((currentIndex + 1) / total) * 100) + "%";
  document.getElementById("questionText").innerText = q.question;

  // build the 4 options
  var grid = document.getElementById("optionsGrid");
  grid.innerHTML = "";
  var letters = ["A", "B", "C", "D"];
  for (var i = 0; i < q.options.length; i++) {
    var btn = document.createElement("button");
    btn.className = "option-btn";
    btn.setAttribute("data-index", i);
    btn.innerText = letters[i] + ". " + q.options[i];
    if (userAnswers[currentIndex] === i) {
      btn.classList.add("selected");
    }
    grid.appendChild(btn);
  }

  // hide explanation box each time we change question
  var box = document.getElementById("explanationBox");
  box.classList.remove("show");
  box.innerText = q.explanation;

  // previous button disabled on first question
  document.getElementById("prevBtn").disabled = (currentIndex === 0);

  // next button text changes to Finish on the last question
  document.getElementById("nextBtn").innerText = (currentIndex === total - 1) ? "Finish" : "Next Question";
}

function handleOptionClick(e) {
  if (!e.target.classList.contains("option-btn")) return;
  var index = parseInt(e.target.getAttribute("data-index"));
  userAnswers[currentIndex] = index;

  var allOptions = document.querySelectorAll(".option-btn");
  allOptions.forEach(function (btn) {
    btn.classList.remove("selected");
  });
  e.target.classList.add("selected");
}

function toggleExplanation() {
  document.getElementById("explanationBox").classList.toggle("show");
}

function goNext() {
  if (currentIndex < currentQuestions.length - 1) {
    currentIndex++;
    renderQuestion();
  } else {
    finishQuiz();
  }
}

function goPrev() {
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestion();
  }
}

function finishQuiz() {
  var correctCount = 0;
  var bestStreak = 0;
  var currentStreak = 0;

  for (var i = 0; i < currentQuestions.length; i++) {
    if (userAnswers[i] === currentQuestions[i].correct) {
      correctCount++;
      currentStreak++;
      if (currentStreak > bestStreak) bestStreak = currentStreak;
    } else {
      currentStreak = 0;
    }
  }

  var total = currentQuestions.length;
  var wrongCount = total - correctCount;
  var percent = Math.round((correctCount / total) * 100);
  var timeTakenSec = Math.round((new Date().getTime() - quizStartTime) / 1000);
  var xpEarned = correctCount * 10;

  // update the result ring
  var circumference = 2 * Math.PI * 76;
  var offset = circumference - (percent / 100) * circumference;
  document.getElementById("resultCircle").style.strokeDashoffset = offset;
  document.getElementById("resultPercent").innerText = percent + "%";

  document.getElementById("statScore").innerText = xpEarned + " XP";
  document.getElementById("statCorrect").innerText = correctCount + "/" + total;
  document.getElementById("statStreak").innerText = bestStreak;
  document.getElementById("statTime").innerText = timeTakenSec + "s";

  document.getElementById("reviewCorrect").innerText = correctCount;
  document.getElementById("reviewWrong").innerText = wrongCount;
  document.getElementById("reviewTotal").innerText = total;

  document.getElementById("roundCompleteModal").classList.add("show");

  // Save this result to the database so the Dashboard can show it later
  saveScoreToServer(total, correctCount, xpEarned, timeTakenSec);
}

/* Sends the finished quiz result to save_score.php using fetch().
   If the request fails (e.g. offline) we just log it - the quiz
   experience itself should not break. */
function saveScoreToServer(total, correctCount, xpEarned, timeTakenSec) {
  fetch("save_score.php", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: "subject=" + encodeURIComponent(quizSubject) +
          "&difficulty=" + encodeURIComponent(quizDifficulty) +
          "&total_questions=" + total +
          "&correct_count=" + correctCount +
          "&xp_earned=" + xpEarned +
          "&time_taken_seconds=" + timeTakenSec
  })
  .then(function (res) { return res.json(); })
  .then(function (data) {
    if (!data.success) {
      console.error("Could not save score:", data.message);
    }
  })
  .catch(function (err) {
    console.error("Error saving score:", err);
  });
}

function openReviewModal() {
  var list = document.getElementById("reviewList");
  list.innerHTML = "";
  var letters = ["A", "B", "C", "D"];

  for (var i = 0; i < currentQuestions.length; i++) {
    var q = currentQuestions[i];
    var userIndex = userAnswers[i];
    var isCorrect = (userIndex === q.correct);

    var item = document.createElement("div");
    item.className = "review-item";

    var userAnswerText = (userIndex === null) ? "No answer" : letters[userIndex] + ". " + q.options[userIndex];
    var correctAnswerText = letters[q.correct] + ". " + q.options[q.correct];

    item.innerHTML =
      '<div class="q-head"><span>' + (i + 1) + '. ' + q.question + '</span>' +
      '<span class="status-icon ' + (isCorrect ? "correct-color" : "wrong-color") + '">' + (isCorrect ? "✔" : "✖") + '</span></div>' +
      '<p>Your answer: ' + userAnswerText + '</p>' +
      '<p>Correct answer: ' + correctAnswerText + '</p>' +
      '<p class="expl">' + q.explanation + '</p>';

    list.appendChild(item);
  }

  document.getElementById("reviewModal").classList.add("show");
}

/* start the quiz page logic once the DOM is ready */
document.addEventListener("DOMContentLoaded", initQuizPage);
