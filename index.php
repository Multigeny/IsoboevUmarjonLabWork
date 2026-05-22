<?php
$a = 5;
$b = -3;

echo "<h3>1. Анализ чисел a = $a, b = $b</h3>";
if ($a >= 0 && $b >= 0) {
    $result1 = $a - $b;
    echo "Оба положительные или ноль. Разность: $a - $b = $result1<br>";
} elseif ($a < 0 && $b < 0) {
    $result1 = $a * $b;
    echo "Оба отрицательные. Произведение: $a * $b = $result1<br>";
} else {
    $result1 = $a + $b;
    echo "Разные знаки. Сумма: $a + $b = $result1<br>";
}

$a2 = rand(0, 15);
echo "<h3>2. Вывод чисел от $a2 до 15 через switch</h3>";
switch ($a2) {
    case 0:  echo "0 ";
    case 1:  echo "1 ";
    case 2:  echo "2 ";
    case 3:  echo "3 ";
    case 4:  echo "4 ";
    case 5:  echo "5 ";
    case 6:  echo "6 ";
    case 7:  echo "7 ";
    case 8:  echo "8 ";
    case 9:  echo "9 ";
    case 10: echo "10 ";
    case 11: echo "11 ";
    case 12: echo "12 ";
    case 13: echo "13 ";
    case 14: echo "14 ";
    case 15: echo "15 ";
            break;
    default: echo "Значение вне диапазона 0..15";
}
echo "<br>";

function add($x, $y) { return $x + $y; }
function subtract($x, $y) { return $x - $y; }
function multiply($x, $y) { return $x * $y; }
function divide($x, $y) { 
    if ($y == 0) return "∞ (деление на ноль)";
    return $x / $y; 
}

function mathOperation($arg1, $arg2, $operation) {
    switch ($operation) {
        case 'add':      return add($arg1, $arg2);
        case 'subtract': return subtract($arg1, $arg2);
        case 'multiply': return multiply($arg1, $arg2);
        case 'divide':   return divide($arg1, $arg2);
        default:         return "Неизвестная операция";
    }
}
echo "<h3>3-4. Арифметические операции</h3>";
echo "add(10,5) = " . mathOperation(10, 5, 'add') . "<br>";
echo "subtract(10,5) = " . mathOperation(10, 5, 'subtract') . "<br>";
echo "multiply(10,5) = " . mathOperation(10, 5, 'multiply') . "<br>";
echo "divide(10,5) = " . mathOperation(10, 5, 'divide') . "<br>";

echo "<h3>5. Текущий год (три способа)</h3>";
echo "Способ 1: " . date('Y') . "<br>";
echo "Способ 2: " . date('Y', time()) . "<br>";
$now = new DateTime();
echo "Способ 3: " . $now->format('Y') . "<br>";

function power($val, $pow) {
    if ($pow == 0) return 1;
    if ($pow < 0) return 1 / power($val, -$pow);
    return $val * power($val, $pow - 1);
}
echo "<h3>6. Возведение в степень рекурсией</h3>";
echo "2^3 = " . power(2, 3) . "<br>";
echo "5^0 = " . power(5, 0) . "<br>";
echo "3^-2 = " . power(3, -2) . "<br>";
?>