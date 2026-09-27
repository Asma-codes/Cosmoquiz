# CosmoQuiz

CosmoQuiz is a quiz/trivia web app built for ICT 1209 – Web Technologies (Mini Project, Phase 3).
Users register, log in, pick a subject and difficulty, answer quiz questions, and see their score,
XP, and history saved to a MySQL database.

## Tech Stack
- HTML5, CSS3
- Vanilla JavaScript
- PHP 8
- MySQL (via XAMPP/WAMP)

## Folder Structure
```
project/
├── css/style.css
├── js/script.js
├── js/quiz.js
├── images/
├── includes/
│   ├── db.php          -> database connection (PDO)
│   └── functions.php   -> helper functions (session, validation)
├── auth/
│   ├── register.php    -> sign up page + logic
│   ├── login.php        -> processes the login form
│   └── logout.php       -> destroys the session
├── contact.php          -> contact form -> messages table
├── save_score.php       -> saves a finished quiz result (called by js/quiz.js)
├── index.php             -> login page
├── dashboard.php         -> shows the logged-in user's stats
├── learn.php              -> subject + difficulty selection
├── quiz.php               -> the quiz itself
├── database.sql
└── README.md
```

## Setup Instructions (XAMPP / WAMP)

1. **Install XAMPP or WAMP** and start Apache + MySQL.
2. **Copy the project folder** into your web server root:
   - XAMPP: `C:/xampp/htdocs/cosmoquiz`
   - WAMP: `C:/wamp64/www/cosmoquiz`
3. **Create the database**:
   - Open phpMyAdmin (`http://localhost/phpmyadmin`)
   - Click **Import**, choose `database.sql`, and click **Go**.
   - This creates the `cosmoquiz_db` database with the `users`, `messages`,
     and `quiz_results` tables.
4. **Check the database settings** in `includes/db.php` match your setup
   (default XAMPP/WAMP: host `localhost`, user `root`, password empty).
5. **Open the app** in your browser: `http://localhost/cosmoquiz/index.php`
6. Click **Sign Up** to create an account, then log in and try a quiz.
   Your scores will appear on the Dashboard.

## How It Works
- Passwords are hashed with `password_hash()` (bcrypt) and checked with
  `password_verify()` — plain text passwords are never stored.
- All database queries use **prepared statements** (PDO) to prevent SQL injection.
- `session_regenerate_id()` runs right after a successful login.
- Every page that needs a logged-in user calls `require_login_root()`
  (or `require_login()` inside `auth/`), which redirects back to the
  login page if no session exists.
- When a quiz round finishes, `js/quiz.js` sends the result to
  `save_score.php` using `fetch()`, which stores it in `quiz_results`.
  `dashboard.php` then reads that table to show Level, XP, Coins,
  Highest Score and Recent Activities.
