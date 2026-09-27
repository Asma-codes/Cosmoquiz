<?php
require 'includes/db.php';
require 'includes/functions.php';
require_login_root();

$userId = $_SESSION['user_id'];


$xpStmt = $pdo->prepare("SELECT COALESCE(SUM(xp_earned), 0) AS total_xp,
                                 COUNT(*) AS quiz_count
                          FROM quiz_results WHERE user_id = ?");
$xpStmt->execute([$userId]);
$xpRow = $xpStmt->fetch(PDO::FETCH_ASSOC);
$totalXp = (int) $xpRow['total_xp'];
$quizCount = (int) $xpRow['quiz_count'];


$xpPerLevel = 500;
$level = intdiv($totalXp, $xpPerLevel) + 1;
$xpIntoLevel = $totalXp % $xpPerLevel;
$levelPercent = round(($xpIntoLevel / $xpPerLevel) * 100);


$coins = intdiv($totalXp, 5);


$bestStmt = $pdo->prepare("SELECT subject, correct_count, total_questions
                            FROM quiz_results WHERE user_id = ?
                            ORDER BY (correct_count / total_questions) DESC
                            LIMIT 1");
$bestStmt->execute([$userId]);
$best = $bestStmt->fetch(PDO::FETCH_ASSOC);
$bestPercent = $best ? round(($best['correct_count'] / $best['total_questions']) * 100) : 0;
$bestSubject = $best ? ucfirst($best['subject']) . " Quiz" : "No quizzes yet";


$recentStmt = $pdo->prepare("SELECT subject, correct_count, total_questions, created_at
                              FROM quiz_results WHERE user_id = ?
                              ORDER BY created_at DESC LIMIT 3");
$recentStmt->execute([$userId]);
$recentActivities = $recentStmt->fetchAll(PDO::FETCH_ASSOC);

$displayName = ucfirst($_SESSION['username']);
?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>CosmoQuiz - Dashboard</title>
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
      <li><a href="dashboard.php" class="active"><span class="icon">🏠</span> Home</a></li>
      <li><a href="learn.php"><span class="icon">▦</span> Learn</a></li>
      <li><a href="contact.php"><span class="icon">✉</span> Contact</a></li>
      <li><a href="#" id="progressLink"><span class="icon">📶</span> Progress</a></li>
      <li><a href="auth/logout.php"><span class="icon">🚪</span> Logout</a></li>
    </ul>
  </div>

  <!-- MAIN CONTENT -->
  <div class="main-content">

    <div class="welcome-row">
      <div class="avatar-circle">👤</div>
      <div>
        <h1 id="welcomeName">Hi <?php echo $displayName; ?> !!</h1>
        <p>Ready for your daily win?</p>
      </div>
    </div>

    <!-- stats cards -->
    <div class="stats-row">
      <div class="card">
        <h3>Level</h3>
        <span class="card-icon">🛡</span>
        <div class="progress-track">
          <div class="progress-fill" style="width: <?php echo $levelPercent; ?>%;"></div>
        </div>
        <p class="xp-label"><?php echo $xpIntoLevel; ?> / <?php echo $xpPerLevel; ?> xp</p>
      </div>

      <div class="card">
        <h3>Highest score</h3>
        <div class="trophy-row">
          <span class="card-icon">🏆</span>
          <div>
            <div class="big-number"><?php echo $bestPercent; ?>%</div>
            <p class="xp-label"><?php echo $bestSubject; ?></p>
          </div>
        </div>
      </div>

      <div class="card">
        <h3>Coins</h3>
        <div class="coin-row">
          <div class="coin-icon">$</div>
          <div class="big-number"><?php echo $coins; ?></div>
        </div>
      </div>
    </div>

    <!-- daily mission + quote / activities -->
    <div class="second-row">
      <div>
        <div class="card">
          <div class="mission-header">
            <h3>Daily Mission</h3>
            <span class="xp-tag">+50 XP</span>
          </div>
          <p class="mission-text">🎯 Complete 3 Quizzes</p>
          <div class="progress-track">
            <div class="progress-fill" style="width: <?php echo min(100, round(($quizCount / 3) * 100)); ?>%;"></div>
          </div>
          <p class="mission-count"><?php echo min($quizCount, 3); ?>/3</p>
        </div>

        <div class="card quote-card">
          <p>⭐ "Small progress every day leads to big result."</p>
          <span style="font-size:28px;">📈</span>
        </div>
      </div>

      <div class="card">
        <h3>Recent Activities</h3>
        <?php if (count($recentActivities) === 0): ?>
          <p class="xp-label">No quizzes played yet. Head to Learn to start one!</p>
        <?php else: ?>
          <?php foreach ($recentActivities as $activity): ?>
            <?php $percent = round(($activity['correct_count'] / $activity['total_questions']) * 100); ?>
            <div class="activity-item">
              <div class="activity-thumb"></div>
              <div>
                <h4><?php echo ucfirst($activity['subject']); ?> Quiz</h4>
                <p>Score : <?php echo $percent; ?>%</p>
              </div>
            </div>
          <?php endforeach; ?>
        <?php endif; ?>
      </div>
    </div>

  </div>
</div>

<!-- toast message -->
<div class="toast" id="toast">Coming soon!</div>

<script src="js/script.js"></script>
</body>
</html>
