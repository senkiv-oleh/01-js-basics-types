/**
 * Task 1.1: Повернути довжину рядка.
 */
function getStringLength(str) {
  return str.length; // Властивість .length повертає кількість символів у рядку
}

/**
 * Task 1.2: Перевести рядок у верхній регістр (великі літери).
 */
function toUpperCase(str) {
  return str.toUpperCase(); // Метод перетворює всі літери на великі
}

/**
 * Task 1.3: Очистити рядок від пробілів на початку та в кінці.
 */
function trimString(str) {
  return str.trim(); // Метод обрізає зайві пробіли з обох країв
}

/**
 * Task 1.4: Повернути останній символ рядка.
 */
function getLastChar(str) {
  return str.at(-1); // Метод .at(-1) бере перший символ з кінця (або str[str.length - 1])
}

/**
 * Task 1.5: Об'єднати (конкатенувати) два рядки через пробіл.
 */
function combineStrings(str1, str2) {
  return `${str1} ${str2}`; // Шаблонний рядок склеює дві змінні з пробілом посередині
}

/**
 * Task 1.6: Замінити перше входження слова у рядку на інше слово.
 */
function replaceWord(str, target, replacement) {
  return str.replace(target, replacement); // Замінює лише перше знайдене входження
}

/**
 * Task 1.7: Отримати частину рядка (підрядок) за вказаними індексами (від start до end).
 */
function getSubstring(str, start, end) {
  return str.slice(start, end); // Вирізає частину рядка від індексу start до end (не включно)
}

/**
 * Task 1.8: Повторити рядок вказану кількість разів.
 */
function repeatString(str, count) {
  return str.repeat(count); // Дублює рядок count разів
}

/**
 * Task 1.9: Заповнити початок рядка символом '*' до вказаної довжини.
 */
function padStartWithAsterisk(str, targetLength) {
  return str.padStart(targetLength, '*'); // Додає '*' на початок, поки довжина не стане targetLength
}

/**
 * Task 1.10: Повернути тип даних переданого значення (за допомогою typeof).
 */
function getType(value) {
  return typeof value; // Оператор повертає рядок із назвою типу ("string", "number" тощо)
}

/**
 * Task 1.11: Перетворити рядок у ціле число (parseInt).
 */
function parseInteger(str) {
  return parseInt(str, 10); // Витягує ціле число з початку рядка у десятковій системі
}

/**
 * Task 1.12: Перевірити, чи є значення строго NaN (Number.isNaN).
 */
function checkIsNaN(value) {
  return Number.isNaN(value); // Повертає true тільки якщо значення дійсно є NaN
}

/**
 * Task 1.13: Округлити число до вказаної кількості знаків після коми (результат має бути числом).
 */
function roundToDecimal(num, decimals) {
  return Number(num.toFixed(decimals)); // .toFixed() повертає рядок, тому Number() перетворює його назад у число
}

/**
 * Task 1.14: Округлити число до меншого цілого (Math.floor).
 */
function roundDown(num) {
  return Math.floor(num); // Округлює вниз до найближчого цілого
}

/**
 * Task 1.15: Знайти найбільше серед трьох чисел (Math.max).
 */
function findMax(a, b, c) {
  return Math.max(a, b, c); // Повертає найбільше з переданих чисел
}

/**
 * Task 1.16: Знайти остачу від ділення a на b за допомогою оператора %.
 */
function getRemainder(a, b) {
  return a % b; // Оператор % повертає залишок від ділення
}

/**
 * Task 1.17: Піднести base до степеня exponent за допомогою оператора **.
 */
function exponentiate(base, exponent) {
  return base ** exponent; // Оператор ** підносить у степінь
}

/**
 * Task 1.18: Перетворити два значення у числа за допомогою унарних плюсів та повернути їх суму (+a + +b).
 */
function sumWithUnaryPlus(a, b) {
  return +a + +b; // Плюс перед змінною перетворює рядок на число перед додаванням
}

/**
 * Task 1.19: Створити змінну із значенням num, додати addVal (+=), помножити на multVal (*=) і повернути результат.
 */
function applyCompoundOperators(num, addVal, multVal) {
  let result = num;
  result += addVal;
  result *= multVal;
  return result;
}

/**
 * Task 1.20: Вивести в консоль (console.log) привітання у форматі "Hello, <name>!".
 */
function logGreeting(name) {
  console.log(`Hello, ${name}!`); // Тут return не потрібен, функція просто виводить текст у консоль
}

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