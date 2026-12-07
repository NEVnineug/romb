<?php
/**
 * РОМБ — form handler for all website forms (request, contact, rent, vacancy, tender).
 * Works on any PHP hosting with mail() configured (the current romb.company hosting runs PHP).
 * Responds with JSON: {"ok": true} or {"ok": false, "error": "..."}.
 */
declare(strict_types=1);

const RECIPIENT = 'r_project-build@ukr.net';      // where requests are delivered
const FROM      = 'no-reply@romb.company';         // sender address on the site domain

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

// Honeypot: bots fill the hidden "website" field.
if (!empty($_POST['website'])) {
    echo json_encode(['ok' => true]);
    exit;
}

$clean = static function ($v, int $max = 2000): string {
    $v = is_string($v) ? $v : '';
    $v = trim(strip_tags($v));
    $v = preg_replace('/[\r\n]+/', "\n", $v);
    return mb_substr($v, 0, $max);
};

$labels = [
    'subject' => 'Тема', 'form' => 'Форма', 'name' => 'Ім’я', 'phone' => 'Телефон', 'email' => 'E-mail',
    'message' => 'Повідомлення', 'age' => 'Вік', 'profession' => 'Професія', 'experience_years' => 'Стаж роботи',
    'experience' => 'Досвід роботи', 'recommendations' => 'Рекомендації', 'courses' => 'Кваліфікаційні курси',
    'licenses' => 'Спеціальні посвідчення', 'tender' => 'Тендер', 'page' => 'Сторінка',
];

$name  = $clean($_POST['name'] ?? '', 200);
$phone = $clean($_POST['phone'] ?? '', 50);
$email = $clean($_POST['email'] ?? '', 200);

if ($name === '' || ($phone === '' && $email === '')) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Вкажіть ім’я та телефон']);
    exit;
}
if ($phone !== '' && strlen(preg_replace('/\D/', '', $phone)) < 9) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Некоректний телефон']);
    exit;
}

$lines = [];
foreach ($labels as $key => $label) {
    if (!isset($_POST[$key])) continue;
    $val = $clean($_POST[$key]);
    if ($val !== '') $lines[] = $label . ': ' . $val;
}
$lines[] = 'Час: ' . date('Y-m-d H:i:s');
$lines[] = 'IP: ' . ($_SERVER['REMOTE_ADDR'] ?? '');

$subject = $clean($_POST['subject'] ?? 'Заявка з сайту', 150);
$encodedSubject = '=?UTF-8?B?' . base64_encode('ROMB: ' . $subject) . '?=';
$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'From: =?UTF-8?B?' . base64_encode('Сайт РОМБ') . '?= <' . FROM . '>',
];
if ($email !== '' && filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $headers[] = 'Reply-To: ' . $email;
}

$sent = @mail(RECIPIENT, $encodedSubject, implode("\n", $lines), implode("\r\n", $headers));

if (!$sent) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Mail transport failed']);
    exit;
}
echo json_encode(['ok' => true]);
