const makeIdGenerator = function () {
    let x = 1;
    return function () {
        return x++;
    };
};

const first = makeIdGenerator();
const second = makeIdGenerator();

console.log(first()); // 1
console.log(first()); // 2
console.log(second()); // 1
console.log(first()); // 3
console.log(second()); // 2
