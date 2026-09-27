<?php

require '../includes/db.php';
require '../includes/functions.php';


if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header("Location: ../index.php");
    exit;
}

$email    = clean_input($_POST['email']);
$password = $_POST['password'];

if ($email === "" || $password === "") {
    set_flash("Please fill in both email and password.");
    header("Location: ../index.php");
    exit;
}


$stmt = $pdo->prepare("SELECT id, username, password FROM users WHERE email = ?");
$stmt->execute([$email]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);


if ($user && password_verify($password, $user['password'])) {


    session_regenerate_id();

    $_SESSION['user_id']  = $user['id'];
    $_SESSION['username'] = $user['username'];

    header("Location: ../dashboard.php");
    exit;

} else {
    set_flash("Incorrect email or password.");
    header("Location: ../index.php");
    exit;
}
