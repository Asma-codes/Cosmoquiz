<?php
require 'includes/db.php';
require 'includes/functions.php';
require_login_root();

$successMessage = "";
$error = "";

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $name    = clean_input($_POST['name']);
    $email   = clean_input($_POST['email']);
    $message = clean_input($_POST['message']);

    if ($name === "" || $email === "" || $message === "") {
        $error = "Please fill in every field.";
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $error = "Please enter a valid email address.";
    } else {
        $stmt = $pdo->prepare(
            "INSERT INTO messages (name, email, message) VALUES (?, ?, ?)"
        );
        $stmt->execute([$name, $email, $message]);

        $successMessage = "Thanks! Your message has been sent.";
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>CosmoQuiz - Contact</title>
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
      <li><a href="learn.php"><span class="icon">▦</span> Learn</a></li>
      <li><a href="contact.php" class="active"><span class="icon">✉</span> Contact</a></li>
      <li><a href="#" id="progressLink"><span class="icon">📶</span> Progress</a></li>
      <li><a href="auth/logout.php"><span class="icon">🚪</span> Logout</a></li>
    </ul>
  </div>

  <!-- MAIN CONTENT -->
  <div class="main-content">
    <h1 class="page-title">Contact Us</h1>

    <div class="card" style="max-width:520px;">
      <h3 style="margin-bottom:16px;">Send us a message</h3>

      <form action="contact.php" method="POST">
        <div class="form-group">
          <label for="name">NAME</label>
          <input type="text" id="name" name="name" placeholder="Your name" required
                 value="<?php echo htmlspecialchars($_POST['name'] ?? ''); ?>">
        </div>

        <div class="form-group">
          <label for="email">EMAIL</label>
          <input type="email" id="email" name="email" placeholder="Your email address" required
                 value="<?php echo htmlspecialchars($_POST['email'] ?? ''); ?>">
        </div>

        <div class="form-group">
          <label for="message">MESSAGE</label>
          <textarea id="message" name="message" rows="5" required
                    placeholder="Write your message here..."
                    style="width:100%; padding:10px; border-radius:8px; background:rgba(255,255,255,0.05); color:inherit; border:1px solid rgba(255,255,255,0.1);"><?php echo htmlspecialchars($_POST['message'] ?? ''); ?></textarea>
        </div>

        <?php if ($error): ?>
          <p class="login-error"><?php echo $error; ?></p>
        <?php endif; ?>

        <?php if ($successMessage): ?>
          <p style="color:#4ade80; margin-bottom:10px;"><?php echo $successMessage; ?></p>
        <?php endif; ?>

        <button type="submit" class="login-btn" style="position:static;">SEND MESSAGE</button>
      </form>
    </div>
  </div>
</div>

<div class="toast" id="toast">Coming soon!</div>

<script src="js/script.js"></script>
</body>
</html>
