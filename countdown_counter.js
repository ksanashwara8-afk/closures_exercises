const makeCountdown = function (start) {
    let x = start;
    return function () {
        return x > 0 ? x-- : 0;
    };
};

const countdown = makeCountdown(3);

console.log(countdown()); // 3
console.log(countdown()); // 2
console.log(countdown()); // 1
console.log(countdown()); // 0
console.log(countdown()); // 0
