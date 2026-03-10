// Перевірка чи рядок є IP адресою
function isIPAddress(ip) {
    let regex = /^(\d{1,3}\.){3}\d{1,3}$/;
    return regex.test(ip);
}


// Пошук rgba(r,g,b,a)
function findRGBA(text) {
    let regex = /rgba\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*(0|1|0?\.\d+)\s*\)/;
    let result = text.match(regex);
    return result ? result[0] : null;
}


// Пошук HEX кольору
function findHexColor(text) {
    let regex = /#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})/;
    let result = text.match(regex);
    return result ? result[0] : null;
}


// Пошук тегів
function findAnyTags(text) {
    let regex = /<\w+[^>]*>/g;
    return text.match(regex);
}

// Пошук додатних чисел
function findPosNum(text) {
    let regex = /\b\d+(\.\d+)?\b/g;
    return text.match(regex);
}


// Пошук дат YYYY-MM-DD
function findDates(text) {
    let regex = /\b\d{4}-\d{2}-\d{2}\b/g;
    return text.match(regex);
}


// Пошук email
function findEmail(text) {
    let regex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g;
    return text.match(regex);
}

// Текст для перевірки
let text = `
Колір rgba(255, 0, 0, 0.5).
HEX колір #FFAA00.
Дата: 2025-03-10.
Email: Lezerd0077@gmail.com.
Числа: 10 25.5 7
<h2>Це параграф.</h2>
IP: 192.168.0.1
`;

// Перевірка IP
console.log("IP 192.168.0.1:", isIPAddress("192.168.0.1"));
console.log("IP abc:", isIPAddress("abc"));

// Пошук RGBA
console.log("RGBA:", findRGBA(text));

// Пошук HEX
console.log("HEX:", findHexColor(text));

// Пошук тегів
console.log("Any tags:", findAnyTags(text));

// Пошук чисел
console.log("Positive numbers:", findPosNum(text));

// Пошук дат
console.log("Dates:", findDates(text));

// Пошук email
console.log("Emails:", findEmail(text));