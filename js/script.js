/* =========================================================
   CosmoQuiz - script.js
   Vanilla JS for small UI behaviour: password show/hide,
   toast messages, modal closing and the learn page's
   subject/difficulty selection. Login, sign up and saving
   scores are now handled by the PHP backend (see auth/ and
   save_score.php).
   ========================================================= */

/* ---- Close any modal board when the dark overlay (outside the board) is clicked ---- */
var allOverlays = document.querySelectorAll(".modal-overlay");
allOverlays.forEach(function (overlay) {
  overlay.addEventListener("click", function (e) {
    if (e.target === overlay) {
      overlay.classList.remove("show");
    }
  });
});

/* ---- Small helper: show a toast message for a couple seconds ---- */
function showToast(message) {
  var toast = document.getElementById("toast");
  if (!toast) return;
  toast.innerText = message;
  toast.classList.add("show");
  setTimeout(function () {
    toast.classList.remove("show");
  }, 2000);
}

/* =========================================================
   LOGIN / SIGN UP PAGE LOGIC
   (show/hide password only - the forms themselves are
   submitted normally to auth/login.php or auth/register.php
   by the browser, no JS needed for that part)
   ========================================================= */
var passwordInput = document.getElementById("password");
var toggleEye = document.getElementById("toggleEye");
if (toggleEye && passwordInput) {
  toggleEye.addEventListener("click", function () {
    if (passwordInput.type === "password") {
      passwordInput.type = "text";
      toggleEye.innerText = "🙈";
    } else {
      passwordInput.type = "password";
      toggleEye.innerText = "👁";
    }
  });
}

var forgotLink = document.getElementById("forgotLink");
if (forgotLink) {
  forgotLink.addEventListener("click", function (e) {
    e.preventDefault();
    showToast("Password reset is coming soon!");
  });
}

/* =========================================================
   PROGRESS / PROFILE LINKS (not built yet, just show a toast)
   ========================================================= */
var progressLink = document.getElementById("progressLink");
if (progressLink) {
  progressLink.addEventListener("click", function (e) {
    e.preventDefault();
    showToast("Progress page is coming soon!");
  });
}

var profileLink = document.getElementById("profileLink");
if (profileLink) {
  profileLink.addEventListener("click", function (e) {
    e.preventDefault();
    showToast("Profile page is coming soon!");
  });
}

/* =========================================================
   LEARN PAGE LOGIC (subject cards + difficulty modal)
   ========================================================= */
var subjectGrid = document.getElementById("subjectGrid");
if (subjectGrid) {

  var difficultyModal = document.getElementById("difficultyModal");
  var difficultyModalSub = document.getElementById("difficultyModalSub");
  var startQuizBtn = document.getElementById("startQuizBtn");
  var selectedSubject = null;
  var selectedLevel = null;

  // subjects that have quiz questions ready (matches readySubjects in quiz.js)
  var subjectsWithContent = ["science", "maths", "ict", "english", "history"];

  // click on a subject card
  var subjectCards = document.querySelectorAll(".subject-card");
  subjectCards.forEach(function (card) {
    card.addEventListener("click", function () {
      var subject = card.getAttribute("data-subject");

      if (subjectsWithContent.indexOf(subject) === -1) {
        showToast(subjectLabel(subject) + " quiz is coming soon!");
        return;
      }

      selectedSubject = subject;
      selectedLevel = null;

      // reset difficulty button styles
      document.querySelectorAll(".difficulty-btn").forEach(function (btn) {
        btn.classList.remove("selected");
      });
      startQuizBtn.disabled = true;

      difficultyModalSub.innerText = subjectLabel(subject) + " - select a level to start";
      difficultyModal.classList.add("show");
    });
  });

  // click on a difficulty button
  var difficultyButtons = document.querySelectorAll(".difficulty-btn");
  difficultyButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      difficultyButtons.forEach(function (b) {
        b.classList.remove("selected");
      });
      btn.classList.add("selected");
      selectedLevel = btn.getAttribute("data-level");
      startQuizBtn.disabled = false;
    });
  });

  // close modal
  document.getElementById("closeDifficultyModal").addEventListener("click", function () {
    difficultyModal.classList.remove("show");
  });

  // start quiz button -> save choice and move to quiz.php
  startQuizBtn.addEventListener("click", function () {
    if (!selectedSubject || !selectedLevel) return;
    localStorage.setItem("cq_subject", selectedSubject);
    localStorage.setItem("cq_difficulty", selectedLevel);
    window.location.href = "quiz.php";
  });
}
