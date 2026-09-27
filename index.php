<?php
require 'includes/functions.php';


if (is_logged_in()) {
    header("Location: dashboard.php");
    exit;
}


$error = get_flash();
?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>CosmoQuiz - Login</title>
<link rel="stylesheet" href="css/style.css">
</head>
<body>


<div class="login-page">
  <div class="login-frame">

    <!-- top bar with logo and sign in / sign up text -->
    <div class="login-topbar">
      <div class="login-logo">
        <img src="images/logo.jpeg" alt="CosmoQuiz Logo">
        <span>CosmoQuiz</span>
      </div>
      <div class="login-links">
        <span>Sign in</span>
        <span>|</span>
        <span id="signupTopLink" style="cursor:pointer;">Sign Up</span>
      </div>
    </div>

    
    <div class="login-box">
      <h1>Hello there,</h1>
      <h1><b>welcome to <span class="highlight">CosmoQuiz</span></b></h1>

      <!-- This form submits to auth/login.php using PHP -->
      <form id="loginForm" action="auth/login.php" method="POST">
        <div class="form-group">
          <label for="email">EMAIL</label>
          <input type="email" id="email" name="email" placeholder="Enter your email address" required>
        </div>

        <div class="form-group">
          <label for="password">PASSWORD</label>
          <div class="password-wrap">
            <input type="password" id="password" name="password" placeholder="Enter your password" required>
            <span class="toggle-eye" id="toggleEye">👁</span>
          </div>
          <a href="#" class="forgot-link" id="forgotLink">Forgot password?</a>
        </div>

        <?php if ($error): ?>
          <p class="login-error"><?php echo $error; ?></p>
        <?php endif; ?>

        <button type="submit" class="login-btn">LOGIN</button>
      </form>

      <p class="signup-hint">Don't have an account? <span id="signupHint">Sign Up</span></p>
    </div>

  </div>
</div>


<div class="toast" id="toast">Coming soon!</div>

<script src="js/script.js"></script>
<script>
  // Sign up links now go to the real registration page
  document.getElementById("signupHint").addEventListener("click", function () {
    window.location.href = "auth/register.php";
  });
  document.getElementById("signupTopLink").addEventListener("click", function () {
    window.location.href = "auth/register.php";
  });
</script>
</body>
</html>
