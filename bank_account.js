const makeAccount = function () {
    let balance = 0;
    return {
        deposit: function (amount) {
            return (balance += amount);
        },
        withdraw: function (amount) {
            return (balance =
                balance > amount ? balance - amount : balance - 0);
        },
        getBalance: function () {
            return balance;
        },
    };
};

const account = makeAccount();

account.deposit(3000);
account.deposit(4000);

console.log(account.getBalance());

account.withdraw(4000);
account.withdraw(4000);

console.log(account.getBalance());
