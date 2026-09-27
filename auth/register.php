<?php

require '../includes/db.php';
require '../includes/functions.php';

if (is_logged_in()) {
    header("Location: ../dashboard.php");
    exit;
}

$error = "";


if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $username = clean_input($_POST['username']);
    $email    = clean_input($_POST['email']);
    $password = $_POST['password']; 
    $confirm  = $_POST['confirm_password'];

    if ($username === "" || $email === "" || $password === "") {
        $error = "Please fill in all fields.";
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $error = "Please enter a valid email address.";
    } elseif (strlen($password) < 6) {
        $error = "Password must be at least 6 characters long.";
    } elseif ($password !== $confirm) {
        $error = "Passwords do not match.";
    } else {

     
        $checkStmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
        $checkStmt->execute([$email]);

        if ($checkStmt->rowCount() > 0) {
            $error = "An account with this email already exists.";
        } else {
           
            $hashedPassword = password_hash($password, PASSWORD_BCRYPT);

            $insertStmt = $pdo->prepare(
                "INSERT INTO users (username, email, password) VALUES (?, ?, ?)"
            );
            $insertStmt->execute([$username, $email, $hashedPassword]);

          
            $_SESSION['user_id']  = $pdo->lastInsertId();
            $_SESSION['username'] = $username;

            header("Location: ../dashboard.php");
            exit;
        }
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>CosmoQuiz - Sign Up</title>
<link rel="stylesheet" href="../css/style.css">
</head>
<body>

<div class="login-page">
  <div class="login-frame">

    <div class="login-topbar">
      <div class="login-logo">
        <img src="../images/logo.jpeg" alt="CosmoQuiz Logo">
        <span>CosmoQuiz</span>
      </div>
      <div class="login-links">
        <span style="cursor:pointer;" onclick="window.location.href='../index.php'">Sign in</span>
        <span>|</span>
        <span>Sign Up</span>
      </div>
    </div>

    <div class="login-box">
      <h1>Create your</h1>
      <h1><b><span class="highlight">CosmoQuiz</span> account</b></h1>

      <form id="registerForm" action="register.php" method="POST">
        <div class="form-group">
          <label for="username">USERNAME</label>
          <input type="text" id="username" name="username" placeholder="Choose a username" required>
        </div>

        <div class="form-group">
          <label for="email">EMAIL</label>
          <input type="email" id="email" name="email" placeholder="Enter your email address" required>
        </div>

        <div class="form-group">
          <label for="password">PASSWORD</label>
          <div class="password-wrap">
            <input type="password" id="password" name="password" placeholder="At least 6 characters" required>
            <span class="toggle-eye" id="toggleEye">👁</span>
          </div>
        </div>

        <div class="form-group">
          <label for="confirm_password">CONFIRM PASSWORD</label>
          <input type="password" id="confirm_password" name="confirm_password" placeholder="Re-enter your password" required>
        </div>

        <?php if ($error): ?>
          <p class="login-error"><?php echo $error; ?></p>
        <?php endif; ?>

        <button type="submit" class="login-btn">SIGN UP</button>
      </form>

      <p class="signup-hint">Already have an account? <span onclick="window.location.href='../index.php'">Login</span></p>
    </div>

  </div>
</div>

<script src="../js/script.js"></script>
</body>
</html>
