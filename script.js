let balance = 200;

function withdraw(amount) {

    console.log("===== ATM SYSTEM =====");

    console.log("Available Balance: $" + balance);

    console.log("Withdraw Amount: $" + amount);

    if (amount <= balance) {

        balance = balance - amount;

        document.getElementById("balance").innerHTML = balance;

        console.log("Transaction Successful!");

        console.log("Remaining Balance: $" + balance);

    } else {

        console.log("Insufficient Balance!");

    }

    console.log("======================");
}