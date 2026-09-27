<?php

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}


function clean_input($data) {
    $data = trim($data);
    $data = htmlspecialchars($data, ENT_QUOTES, 'UTF-8');
    return $data;
}


function is_logged_in() {
    return isset($_SESSION['user_id']);
}


function require_login() {
    if (!is_logged_in()) {
        header("Location: ../index.php"); 
        exit;
    }
}


function require_login_root() {
    if (!is_logged_in()) {
        header("Location: index.php");
        exit;
    }
}


function set_flash($message) {
    $_SESSION['flash'] = $message;
}


function get_flash() {
    if (isset($_SESSION['flash'])) {
        $message = $_SESSION['flash'];
        unset($_SESSION['flash']);
        return $message;
    }
    return null;
}
