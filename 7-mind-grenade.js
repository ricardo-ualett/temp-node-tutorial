const num1 = 5;
const num2 = 10;

function addValues() {
    console.log(`The sum is: ${num1 + num2}`)
}

addValues();

// If a function is executed, it will run in another module that imports it. Even though we're not explicitly exporting it here