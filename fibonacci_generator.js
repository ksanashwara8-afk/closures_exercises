const fibonacci = function () {
    let previous = 0;
    let current = 1;

    return function () {
        const next = previous + current;

        previous = current;
        current = next;

        return previous;
    };
};

const next = fibonacci();

console.log(next());
console.log(next());
console.log(next());
console.log(next());
console.log(next());
console.log(next());
