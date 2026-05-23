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
$email    = trim($body["email"]    ?? "");
$password = trim($body["password"] ?? "");

if (!$email || !$password) { echo json_encode(["error" => "Email and password required"]); exit; }

$db   = getDB();
$stmt = $db->prepare("SELECT * FROM users WHERE email = ?");
$stmt->execute([$email]);
$user = $stmt->fetch();

if (!$user || !password_verify($password, $user["password"])) {
    http_response_code(401);
    echo json_encode(["error" => "Invalid credentials"]);
    exit;
}

$payload = ["id" => $user["id"], "username" => $user["username"], "email" => $user["email"]];
$token   = jwt_create($payload);
echo json_encode(["token" => $token, "user" => $payload]);
