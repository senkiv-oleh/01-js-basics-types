
// Завдання 1.1. Довжина рядка
function getStringLength(str) {
  return str.length; // Кількість символів
}

// Завдання 1.2. Великі літери
function toUpperCase(str) {
  return str.toUpperCase(); // Переводимо у верхній регістр
}

// Завдання 1.3. Видалення зайвих пробілів
function trimString(str) {
  return str.trim(); // Видаляємо пробіли з початку та кінця
}

// Завдання 1.4. Останній символ рядка
function getLastChar(str) {
  return str.charAt(str.length - 1); // Індекс останнього символу
}

// Завдання 1.5. Об'єднання рядків
function combineStrings(str1, str2) {
  return str1 + " " + str2; // З'єднуємо через пробіл
}

// Завдання 1.6. Заміна слова
function replaceWord(str, target, replacement) {
  return str.replace(target, replacement); // Замінюємо перше входження
}

// Завдання 1.7. Отримання частини рядка
function getSubstring(str, start, end) {
  return str.substring(start, end); // Від start до end, не включаючи end
}

// Завдання 1.8. Повторення рядка
function repeatString(str, count) {
  return str.repeat(count); // Повторюємо рядок count разів
}

// Завдання 1.9. Доповнення рядка зірочками
function padStartWithAsterisk(str, targetLength) {
  return str.padStart(targetLength, "*"); // Додаємо зірочки на початок
}

// Завдання 1.10. Визначення типу даних
function getType(value) {
  return typeof value; // Повертаємо тип значення
}

// Завдання 1.11. Перетворення рядка на число
function parseInteger(str) {
  return parseInt(str); // Перетворюємо на ціле число
}

// Завдання 1.12. Перевірка на NaN
function checkIsNaN(value) {
  return Number.isNaN(value); // Повертаємо true або false
}

// Завдання 1.13. Округлення числа
function roundToDecimal(num, decimals) {
  return Number(num.toFixed(decimals)); // Округлюємо та повертаємо число
}

// Завдання 1.14. Округлення вниз
function roundDown(num) {
  return Math.floor(num); // Округлюємо до меншого цілого
}

// Завдання 1.15. Найбільше число
function findMax(a, b, c) {
  return Math.max(a, b, c); // Знаходимо максимум
}

// Завдання 1.16. Остача від ділення
function getRemainder(a, b) {
  return a % b; // Повертаємо остачу
}

// Завдання 1.17. Піднесення до степеня
function exponentiate(base, exponent) {
  return base ** exponent; // Підносимо число до степеня
}

// Завдання 1.18. Додавання двох значень
function sumWithUnaryPlus(a, b) {
  return +a + +b; // Перетворюємо значення на числа і додаємо
}

// Завдання 1.19. Комбіновані оператори
function applyCompoundOperators(num, addVal, multVal) {
  let result = num; // Створюємо змінну
  result += addVal; // Додаємо значення
  result *= multVal; // Множимо значення
  return result; // Повертаємо результат
}

// Завдання 1.20. Привітання
function logGreeting(name) {
  console.log("Hello, " + name + "!"); // Виводимо привітання
}

// Експорт функцій для автоматичних тестів
module.exports = {
  getStringLength,
  toUpperCase,
  trimString,
  getLastChar,
  combineStrings,
  replaceWord,
  getSubstring,
  repeatString,
  padStartWithAsterisk,
  getType,
  parseInteger,
  checkIsNaN,
  roundToDecimal,
  roundDown,
  findMax,
  getRemainder,
  exponentiate,
  sumWithUnaryPlus,
  applyCompoundOperators,
  logGreeting
};
