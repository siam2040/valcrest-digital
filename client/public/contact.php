<?php
// Valcrest Digital contact form endpoint (static hosting friendly).
// Validates input, blocks basic spam, emails the brief to hello@valcrestdigital.com.
header('Content-Type: application/json; charset=utf-8');

function respond($ok, $error = null, $code = 200) {
    http_response_code($code);
    echo json_encode($ok ? ['ok' => true] : ['ok' => false, 'error' => $error]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(false, 'Method not allowed.', 405);
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) {
    $data = $_POST;
}

// Honeypot: real visitors never fill this hidden field.
if (!empty($data['website_url'])) {
    respond(true); // silently accept and drop spam
}

$name    = trim((string)($data['name'] ?? ''));
$email   = trim((string)($data['email'] ?? ''));
$company = trim((string)($data['company'] ?? ''));
$message = trim((string)($data['message'] ?? ''));
$timeline = trim((string)($data['timeline'] ?? ''));
$services = $data['services'] ?? [];
if (!is_array($services)) $services = [$services];
$services = array_slice(array_map(fn($s) => trim((string)$s), $services), 0, 10);

// Length limits
if (strlen($name) > 120 || strlen($email) > 160 || strlen($company) > 160 ||
    strlen($message) > 5000 || strlen($timeline) > 80) {
    respond(false, 'Your message is too long. Please shorten it or reach us on WhatsApp.', 422);
}
foreach ($services as $s) {
    if (strlen($s) > 80) respond(false, 'Invalid service selection.', 422);
}

// No header injection via name/email
if (preg_match('/[\r\n]/', $name . $email)) {
    respond(false, 'Invalid input.', 422);
}
if ($name === '' || $message === '') {
    respond(false, 'Please add your name and a short message about your project.', 422);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(false, 'Please enter a valid email address so we can reply.', 422);
}
// Basic spam heuristics: too many links
if (substr_count(strtolower($message), 'http') > 4) {
    respond(false, 'Too many links in the message. Please reach us on WhatsApp instead.', 422);
}

$to = 'hello@valcrestdigital.com';
$subject = 'New project brief from valcrestdigital.com — ' . $name;
$lines = [
    'New project brief from the Valcrest Digital website',
    '---------------------------------------------------',
    'Name: ' . $name,
    'Email: ' . $email,
];
if ($company !== '') $lines[] = 'Company: ' . $company;
if (!empty($services)) $lines[] = 'Services: ' . implode(', ', $services);
if ($timeline !== '') $lines[] = 'Timeline: ' . $timeline;
$lines[] = '';
$lines[] = 'About the project:';
$lines[] = $message;
$body = implode("\n", $lines);

$headers = [
    'From: Valcrest Digital Website <hello@valcrestdigital.com>',
    'Reply-To: ' . $email,
    'Content-Type: text/plain; charset=utf-8',
    'X-Mailer: PHP/' . phpversion(),
];

$sent = @mail($to, $subject, $body, implode("\r\n", $headers));
if ($sent) {
    respond(true);
}
respond(false, 'Could not send right now. Please message us on WhatsApp: 01955719705', 500);
