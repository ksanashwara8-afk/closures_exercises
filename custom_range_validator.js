const makeRangeValidator = function (min, max) {
    return function (x) {
        return max >= x >= min;
    };
};

const a = makeRangeValidator(10, 50);
const b = makeRangeValidator(0, 100);

console.log(a(2)); //false
console.log(b(92)); //true
