const boundedCounter = function (min, max) {
    let y = min;

    return {
        increment: function () {
            return y < max ? y++ : max;
        },
        decrement: function () {
            return y > min ? y-- : min;
        },
    };
};
const countdown = boundedCounter(3, 5);

console.log(countdown.increment()); // 3
console.log(countdown.increment()); // 4
console.log(countdown.increment()); // 5
console.log(countdown.decrement()); // 5
console.log(countdown.decrement()); // 4
console.log(countdown.decrement()); // 3
console.log(countdown.decrement()); // 3
