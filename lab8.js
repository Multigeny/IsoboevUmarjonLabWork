// ========== Первое задание ==========
function pickPropArray(arr, prop) {
    const result = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i].hasOwnProperty(prop)) {
            result.push(arr[i][prop]);
        }
    }
    return result;
}

// ========== ЗАДАНИЕ 2 ==========
function createCounter() {
    let count = 0;
    return function() {
        count++;
        console.log(count);
    };
}

// ========== 3-е задание==========
function spinWords(str) {
    const words = str.split(' ');
    const result = [];
    
    for (let i = 0; i < words.length; i++) {
        const word = words[i];
        if (word.length >= 5) {
            const reversed = word.split('').reverse().join('');
            result.push(reversed);
        } else {
            result.push(word);
        }
    }
    
    return result.join(' ');
}

// ========== четвертая необьязательная ==========
function twoSum(nums, target) {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] === target) {
                return [i, j];
            }
        }
    }
    return [];
}

// ========== пятое ==========
function longestCommonPrefix(strs) {
    if (strs.length === 0) return '';
    
    const reversed = strs.map(word => word.split('').reverse().join(''));
    
    let prefix = reversed[0];
    
    for (let i = 1; i < reversed.length; i++) {
        while (reversed[i].indexOf(prefix) !== 0) {
            prefix = prefix.slice(0, -1);
            if (prefix === '') return '';
        }
    }
    
    const result = prefix.split('').reverse().join('');
    
    return result.length >= 2 ? result : '';
}



// ========== Проверяем  ==========
console.log('=== ЗАДАНИЕ 1 ===');
const students = [
    { name: 'Павел', age: 20 },
    { name: 'Иван', age: 20 },
    { name: 'Эдем', age: 20 },
    { name: 'Денис', age: 20 },
    { name: 'Виктория', age: 20 },
    { age: 40 },
];
console.log(pickPropArray(students, 'name'));
// Ожидаеся вывод: ['Павел', 'Иван', 'Эдем', 'Денис', 'Виктория']

console.log('\n=== ЗАДАНИЕ 2 ===');
const counter1 = createCounter();
counter1();
counter1();
counter1();
const counter2 = createCounter();
counter2();
counter2();

console.log('\n=== ЗАДАНИЕ 3 ===');
console.log(spinWords("Привет от Legacy"));
console.log(spinWords("This is a test"));

console.log('\n=== ЗАДАНИЕ 4* ===');
console.log(twoSum([2, 7, 11, 15], 9));

console.log('\n=== ЗАДАНИЕ 5* ===');
console.log(longestCommonPrefix(["цветок", "поток", "хлопок"]));
console.log(longestCommonPrefix(["собака", "гоночная машина", "машина"]));