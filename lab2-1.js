function isInteger(num) {
    return Number.isInteger(num);
}

// приклади
console.log(isInteger(1));    // true
console.log(isInteger(1.5));  // false
console.log(isInteger(-0.5)); // false