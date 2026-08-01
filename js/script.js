
var allOverlays = document.querySelectorAll(".modal-overlay");
allOverlays.forEach(function (overlay) {
  overlay.addEventListener("click", function (e) {
    if (e.target === overlay) {
      overlay.classList.remove("show");
    }
  });
});

function showToast(message) {
  var toast = document.getElementById("toast");
  if (!toast) return;
  toast.innerText = message;
  toast.classList.add("show");
  setTimeout(function () {
    toast.classList.remove("show");
  }, 2000);
}

var loginForm = document.getElementById("loginForm");
if (loginForm) {

  var toggleEye = document.getElementById("toggleEye");
  var passwordInput = document.getElementById("password");
  toggleEye.addEventListener("click", function () {
    if (passwordInput.type === "password") {
      passwordInput.type = "text";
      toggleEye.innerText = "🙈";
    } else {
      passwordInput.type = "password";
      toggleEye.innerText = "👁";
    }
  });

  
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    var email = document.getElementById("email").value.trim();
    var password = document.getElementById("password").value.trim();
    var errorBox = document.getElementById("loginError");

    if (email === "" || password === "") {
      errorBox.innerText = "Please fill in both email and password.";
      return;
    }

  
    var name = email.split("@")[0];
    localStorage.setItem("cq_username", name);

    window.location.href = "dashboard.html";
  });


  var forgotLink = document.getElementById("forgotLink");
  if (forgotLink) {
    forgotLink.addEventListener("click", function (e) {
      e.preventDefault();
      showToast("Password reset is coming soon!");
    });
  }

  var signupHint = document.getElementById("signupHint");
  if (signupHint) {
    signupHint.addEventListener("click", function () {
      showToast("Sign up is coming soon!");
    });
  }
}

var welcomeName = document.getElementById("welcomeName");
if (welcomeName) {
  var savedName = localStorage.getItem("cq_username");
  if (savedName) {
    var niceName = savedName.charAt(0).toUpperCase() + savedName.slice(1);
    welcomeName.innerText = "Hi " + niceName + " !!";
  }
}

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

var subjectGrid = document.getElementById("subjectGrid");
if (subjectGrid) {

  var difficultyModal = document.getElementById("difficultyModal");
  var difficultyModalSub = document.getElementById("difficultyModalSub");
  var startQuizBtn = document.getElementById("startQuizBtn");
  var selectedSubject = null;
  var selectedLevel = null;

  var subjectsWithContent = ["science", "maths", "ict", "english", "history"];

  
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

    
      document.querySelectorAll(".difficulty-btn").forEach(function (btn) {
        btn.classList.remove("selected");
      });
      startQuizBtn.disabled = true;

      difficultyModalSub.innerText = subjectLabel(subject) + " - select a level to start";
      difficultyModal.classList.add("show");
    });
  });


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


  document.getElementById("closeDifficultyModal").addEventListener("click", function () {
    difficultyModal.classList.remove("show");
  });


  startQuizBtn.addEventListener("click", function () {
    if (!selectedSubject || !selectedLevel) return;
    localStorage.setItem("cq_subject", selectedSubject);
    localStorage.setItem("cq_difficulty", selectedLevel);
    window.location.href = "quiz.html";
  });


  var pLink = document.getElementById("progressLink");
  if (pLink) {
    pLink.addEventListener("click", function (e) {
      e.preventDefault();
      showToast("Progress page is coming soon!");
    });
  }
  var prLink = document.getElementById("profileLink");
  if (prLink) {
    prLink.addEventListener("click", function (e) {
      e.preventDefault();
      showToast("Profile page is coming soon!");
    });
  }
}
