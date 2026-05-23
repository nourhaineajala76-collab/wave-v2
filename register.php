<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json");
if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") { http_response_code(200); exit; }

require_once __DIR__ . "/../../config/database.php";
require_once __DIR__ . "/../../config/jwt.php";
require_once __DIR__ . "/../../config/helpers.php";

$body     = json_decode(file_get_contents("php://input"), true) ?? [];
$username = trim($body["username"] ?? "");
$email    = trim($body["email"]    ?? "");
$password = trim($body["password"] ?? "");

if (!$username || !$email || !$password) { echo json_encode(["error" => "All fields required"]); exit; }

$db = getDB();
$stmt = $db->prepare("SELECT id FROM users WHERE email=? OR username=?");
$stmt->execute([$email, $username]);
if ($stmt->fetch()) { http_response_code(409); echo json_encode(["error" => "Email or username already taken"]); exit; }

$hash = password_hash($password, PASSWORD_BCRYPT);
$stmt = $db->prepare("INSERT INTO users (username, email, password) VALUES (?,?,?)");
$stmt->execute([$username, $email, $hash]);
$id = $db->lastInsertId();

$user  = ["id" => $id, "username" => $username, "email" => $email];
$token = jwt_create($user);
http_response_code(201);
echo json_encode(["token" => $token, "user" => $user]);
