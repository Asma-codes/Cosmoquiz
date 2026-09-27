<?php
require 'includes/functions.php';
require_login_root();
?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>CosmoQuiz - Learn</title>
<link rel="stylesheet" href="css/style.css">
</head>
<body>

<div class="app-page">

  <!-- SIDEBAR -->
  <div class="sidebar">
    <div class="sidebar-logo">
      <img src="images/logo.jpeg" alt="CosmoQuiz Logo">
      <span>CosmoQuiz</span>
    </div>
    <ul class="sidebar-nav">
      <li><a href="dashboard.php"><span class="icon">🏠</span> Home</a></li>
      <li><a href="learn.php" class="active"><span class="icon">▦</span> Learn</a></li>
      <li><a href="contact.php"><span class="icon">✉</span> Contact</a></li>
      <li><a href="#" id="progressLink"><span class="icon">📶</span> Progress</a></li>
      <li><a href="auth/logout.php"><span class="icon">🚪</span> Logout</a></li>
    </ul>
  </div>

 
  <div class="main-content">
    <h1 class="page-title">Subjects</h1>

    <div class="subject-grid" id="subjectGrid">
      <div class="subject-card" data-subject="science">
        <div class="subject-icon">🔬</div>
        <h4>Science</h4>
      </div>
      <div class="subject-card" data-subject="maths">
        <div class="subject-icon">➗</div>
        <h4>Maths</h4>
      </div>
      <div class="subject-card" data-subject="ict">
        <div class="subject-icon">🖥</div>
        <h4>ICT</h4>
      </div>
      <div class="subject-card" data-subject="gk">
        <div class="subject-icon">🌐</div>
        <h4>GK</h4>
      </div>
      <div class="subject-card" data-subject="english">
        <div class="subject-icon">📖</div>
        <h4>English</h4>
      </div>
      <div class="subject-card" data-subject="history">
        <div class="subject-icon">🏺</div>
        <h4>History</h4>
      </div>
      <div class="subject-card" data-subject="geography">
        <div class="subject-icon">🌍</div>
        <h4>Geography</h4>
      </div>
      <div class="subject-card" data-subject="sports">
        <div class="subject-icon">🔍</div>
        <h4>Sports</h4>
      </div>
    </div>
  </div>
</div>


<div class="modal-overlay" id="difficultyModal">
  <div class="modal-board">
    <button class="modal-close" id="closeDifficultyModal">✕</button>
    <h2 class="modal-title" id="difficultyModalTitle">Choose difficulty</h2>
    <p class="modal-sub" id="difficultyModalSub">Select a level to start the quiz</p>

    <button class="difficulty-btn" data-level="easy">Easy</button>
    <button class="difficulty-btn" data-level="medium">Medium</button>
    <button class="difficulty-btn" data-level="hard">Hard</button>

    <button class="start-quiz-btn" id="startQuizBtn" disabled>Start Quiz</button>
  </div>
</div>

<div class="toast" id="toast">Coming soon!</div>

<script src="js/quiz.js"></script>
<script src="js/script.js"></script>
</body>
</html>
