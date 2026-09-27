<?php

require 'includes/db.php';
require 'includes/functions.php';

header('Content-Type: application/json');


if (!is_logged_in()) {
    echo json_encode(["success" => false, "message" => "Not logged in."]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(["success" => false, "message" => "Invalid request method."]);
    exit;
}

$userId          = $_SESSION['user_id'];
$subject         = clean_input($_POST['subject'] ?? '');
$difficulty      = clean_input($_POST['difficulty'] ?? '');
$totalQuestions  = (int) ($_POST['total_questions'] ?? 0);
$correctCount    = (int) ($_POST['correct_count'] ?? 0);
$xpEarned        = (int) ($_POST['xp_earned'] ?? 0);
$timeTakenSec    = (int) ($_POST['time_taken_seconds'] ?? 0);


if ($subject === '' || $difficulty === '' || $totalQuestions <= 0) {
    echo json_encode(["success" => false, "message" => "Missing or invalid quiz data."]);
    exit;
}

$stmt = $pdo->prepare(
    "INSERT INTO quiz_results
        (user_id, subject, difficulty, total_questions, correct_count, xp_earned, time_taken_seconds)
     VALUES (?, ?, ?, ?, ?, ?, ?)"
);
$stmt->execute([$userId, $subject, $difficulty, $totalQuestions, $correctCount, $xpEarned, $timeTakenSec]);

echo json_encode(["success" => true, "message" => "Score saved."]);
