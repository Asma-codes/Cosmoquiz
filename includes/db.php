<?php

$db_host = "localhost";
$db_name = "cosmoquiz_db";
$db_user = "root";
$db_pass = "";   
try {
   
    $dsn = "mysql:host=" . $db_host . ";dbname=" . $db_name . ";charset=utf8mb4";

    $pdo = new PDO($dsn, $db_user, $db_pass);

    
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

} catch (PDOException $e) {
    
    die("Database connection failed: " . $e->getMessage());
}
