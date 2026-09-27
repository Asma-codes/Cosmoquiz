<?php
require 'includes/functions.php';
require_login_root();
?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>CosmoQuiz - Quiz</title>
<link rel="stylesheet" href="css/style.css">
</head>
<body>

<div class="app-page">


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

 
  <div class="main-content quiz-wrap">
    <div class="quiz-card">

      <div class="quiz-top">
        <button class="back-arrow" id="backToLearn">‹</button>
        <h2 id="quizSubjectTitle">Science Quiz</h2>
      </div>

      <div class="quiz-progress-track">
        <div class="quiz-progress-fill" id="quizProgressFill" style="width:0%;"></div>
      </div>
      <p class="quiz-count" id="quizCount">1/5</p>

      <p class="question-text" id="questionText">Loading question...</p>

      <div class="options-grid" id="optionsGrid">
        
      </div>

      <button class="explain-btn" id="explainBtn">Explanation</button>
      <div class="explanation-box" id="explanationBox"></div>

      <div class="quiz-nav-row">
        <button class="nav-btn" id="prevBtn">Previous</button>
        <button class="nav-btn primary" id="nextBtn">Next Question</button>
      </div>

    </div>
  </div>
</div>


<div class="modal-overlay" id="roundCompleteModal">
  <div class="modal-board">
    <h2 class="modal-title" style="text-align:center;">Round Complete</h2>
    <p class="modal-sub" style="text-align:center;">Here is how you did</p>

    <div class="result-ring-wrap">
      <div class="result-ring" id="resultRing">
        <svg width="170" height="170">
          <circle cx="85" cy="85" r="76" stroke="rgba(255,255,255,0.08)" stroke-width="12" fill="none"></circle>
          <circle id="resultCircle" cx="85" cy="85" r="76" stroke="#8b5cf6" stroke-width="12" fill="none"
            stroke-linecap="round" stroke-dasharray="478" stroke-dashoffset="478"
            transform="rotate(-90 85 85)"></circle>
        </svg>
        <span id="resultPercent">0%</span>
      </div>
    </div>

    <div class="result-stats">
      <div>
        <span class="label">Score</span>
        <span class="value" id="statScore">0</span>
      </div>
      <div>
        <span class="label">Correct</span>
        <span class="value" id="statCorrect">0</span>
      </div>
      <div>
        <span class="label">Best streak</span>
        <span class="value" id="statStreak">0</span>
      </div>
      <div>
        <span class="label">Time</span>
        <span class="value" id="statTime">0s</span>
      </div>
    </div>

    <button class="result-btn" id="reviewAnswerBtn">Review answer</button>
    <button class="result-btn" id="playAgainBtn">Play again</button>
    <button class="result-btn primary" id="backToLearnBtn">Back to Learn</button>
  </div>
</div>

<!-- REVIEW ANSWERS MODAL -->
<div class="modal-overlay" id="reviewModal">
  <div class="modal-board wide">
    <button class="modal-close" id="closeReviewModal">✕</button>
    <h2 class="modal-title">Review Answer</h2>
    <p class="modal-sub">All Answers</p>

    <div class="review-summary">
      <div>
        <span class="label">Correct</span>
        <span class="value correct-color" id="reviewCorrect">0</span>
      </div>
      <div>
        <span class="label">Wrong</span>
        <span class="value wrong-color" id="reviewWrong">0</span>
      </div>
      <div>
        <span class="label">Total</span>
        <span class="value" id="reviewTotal">0</span>
      </div>
    </div>

    <div id="reviewList">
      <!-- review items injected by quiz.js -->
    </div>

    <button class="result-btn primary" id="reviewBackBtn">Back to Learn</button>
  </div>
</div>

<script src="js/quiz.js"></script>
<script src="js/script.js"></script>
</body>
</html>
