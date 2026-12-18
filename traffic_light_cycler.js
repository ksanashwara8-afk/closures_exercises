const cycler = function (elements) {
    let index = 0;

    return function () {
        const element = elements[index];

        index = (index + 1) % elements.length;

        return element;
    };
};

const trafficCycler = cycler(["red", "yellow", "green"]);

console.log(trafficCycler());
console.log(trafficCycler());
console.log(trafficCycler());
console.log(trafficCycler());
console.log(trafficCycler());
