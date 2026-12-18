const makeIterator = function (initState, fn) {
    let state = initState;

    return function () {
        const oldState = state;
        state = fn(state);

        return oldState;
    };
};

const integers = makeIterator(1, function (x) {
    return x + 1;
});

const even = makeIterator(2, function (x) {
    return x % 2 === 0 ? x + 2 : x + 1;
});

const powersOfThree = makeIterator(1, function (x) {
    return x * 3;
});

const squares = makeIterator(1, function (x) {
    return (Math.floor(Math.sqrt(x)) + 1) ** 2;
});

console.log(integers());
console.log(integers());
console.log(integers());

console.log(even());
console.log(even());
console.log(even());

console.log(powersOfThree());
console.log(powersOfThree());
console.log(powersOfThree());

console.log(squares());
console.log(squares());
console.log(squares());
console.log(squares());
