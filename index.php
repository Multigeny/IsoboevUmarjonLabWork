<?php
echo "<h3>1. Цикл do…while от 0 до 10</h3>";
$i = 0;
do {
    if ($i == 0) echo "$i – это ноль.<br>";
    elseif ($i % 2 == 0) echo "$i – чётное число.<br>";
    else echo "$i – нечётное число.<br>";
    $i++;
} while ($i <= 10);

echo "<h3>2. Массив областей и городов</h3>";
$regions = [
    "Московская область" => ["Москва", "Зеленоград", "Клин"],
    "Ленинградская область" => ["Санкт-Петербург", "Всеволожск", "Павловск", "Кронштадт"],
    "Рязанская область" => ["Рязань", "Касимов", "Скопин", "Ряжск"]
];
foreach ($regions as $region => $cities) {
    echo "$region:<br>" . implode(", ", $cities) . "<br><br>";
}

echo "<h3>3. Транслитерация</h3>";
$translit = [
    'а'=>'a','б'=>'b','в'=>'v','г'=>'g','д'=>'d','е'=>'e','ё'=>'yo','ж'=>'zh',
    'з'=>'z','и'=>'i','й'=>'y','к'=>'k','л'=>'l','м'=>'m','н'=>'n','о'=>'o',
    'п'=>'p','р'=>'r','с'=>'s','т'=>'t','у'=>'u','ф'=>'f','х'=>'kh','ц'=>'ts',
    'ч'=>'ch','ш'=>'sh','щ'=>'sch','ъ'=>'','ы'=>'y','ь'=>'','э'=>'e','ю'=>'yu','я'=>'ya'
];
function translit($str, $dict) {
    $str = mb_strtolower($str);
    $result = '';
    for ($i = 0; $i < mb_strlen($str); $i++) {
        $ch = mb_substr($str, $i, 1);
        $result .= isset($dict[$ch]) ? $dict[$ch] : $ch;
    }
    return $result;
}
$text = "Привет, мир!";
echo "Исходная строка: $text<br>";
echo "Транслитерация: " . translit($text, $translit) . "<br>";

echo "<h3>4. Динамическое меню</h3>";
$menu = [
    "Главная" => "/",
    "О нас" => "/about",
    "Услуги" => [
        "Веб-разработка" => "/services/web",
        "SEO" => "/services/seo"
    ],
    "Контакты" => "/contacts"
];
function renderMenu($items) {
    echo "<ul>";
    foreach ($items as $label => $url) {
        if (is_array($url)) {
            echo "<li>$label";
            renderMenu($url);
            echo "</li>";
        } else {
            echo "<li><a href='$url'>$label</a></li>";
        }
    }
    echo "</ul>";
}
renderMenu($menu);

echo "<h3>5. Города на букву 'К' (из задания 2)</h3>";
foreach ($regions as $region => $cities) {
    $filtered = array_filter($cities, fn($city) => mb_substr($city, 0, 1) === 'К');
    if (!empty($filtered)) {
        echo "$region: " . implode(", ", $filtered) . "<br>";
    }
}
?>