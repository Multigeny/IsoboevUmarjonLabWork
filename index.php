<?php
date_default_timezone_set('Asia/Yekaterinburg');
$pageTitle = "Главная страница";
$heading = "Добро пожаловать!";
$currentYear = date("Y");

function getFormattedTime() {
    $hours = (int) date("H");
    $minutes = (int) date("i");

    $hourStr = '';
    if ($hours % 10 == 1 && $hours % 100 != 11) {
        $hourStr = "час";
    } elseif (($hours % 10 >= 2 && $hours % 10 <= 4) && ($hours % 100 < 10 || $hours % 100 >= 20)) {
        $hourStr = "часа";
    } else {
        $hourStr = "часов";
    }

    $minuteStr = '';
    if ($minutes % 10 == 1 && $minutes % 100 != 11) {
        $minuteStr = "минута";
    } elseif (($minutes % 10 >= 2 && $minutes % 10 <= 4) && ($minutes % 100 < 10 || $minutes % 100 >= 20)) {
        $minuteStr = "минуты";
    } else {
        $minuteStr = "минут";
    }

    return "{$hours} {$hourStr} {$minutes} {$minuteStr}";
}
?>
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <title><?= htmlspecialchars($pageTitle) ?></title>
</head>
<body>
    <h1><?= htmlspecialchars($heading) ?></h1>
    <p>Текущий год: <?= htmlspecialchars($currentYear) ?></p>
    <p>Текущее время: <?= htmlspecialchars(getFormattedTime()) ?></p>
</body>
</html>