const makePlayer = function () {
    let x = 0;
    let y = 0;

    return {
        moveUp: function () {
            y--;
        },

        moveDown: function () {
            y++;
        },

        moveLeft: function () {
            x--;
        },

        moveRight: function () {
            x++;
        },

        getPosition: function () {
            return {
                x: x,
                y: y,
            };
        },
        reset: function () {
            return {
                x: 0,
                y: 0,
            };
        },
    };
};

const player1 = makePlayer();
const player2 = makePlayer();

player1.moveUp();
player1.moveDown();
player1.moveLeft();
console.log(player1.getPosition());

player2.moveUp();
player2.moveDown();
console.log(player1.getPosition());
console.log(player2.getPosition());
